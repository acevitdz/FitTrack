const crypto = require("node:crypto");

const CACHE_CONTROL = "public,max-age=31536000,immutable";
const CONTENT_TYPE = "image/webp";
const MAX_SOURCE_BYTES = 12 * 1024 * 1024;
const TARGET_BYTES = 3 * 1024 * 1024;

function storageBucketForProject(project, explicitBucket) {
  return explicitBucket?.trim() || `${project}.firebasestorage.app`;
}

function contentHash(bytes) {
  return crypto.createHash("sha256").update(bytes).digest("hex");
}

function stableDownloadToken(hash) {
  const raw = hash.slice(0, 32).padEnd(32, "0").split("");
  raw[12] = "4";
  raw[16] = ((Number.parseInt(raw[16], 16) & 0x3) | 0x8).toString(16);
  return [
    raw.slice(0, 8).join(""),
    raw.slice(8, 12).join(""),
    raw.slice(12, 16).join(""),
    raw.slice(16, 20).join(""),
    raw.slice(20, 32).join(""),
  ].join("-");
}

function buildObjectName(exerciseId, hash) {
  const safeId = String(exerciseId).replace(/[^a-zA-Z0-9_-]/g, "-");
  return `exercise-templates/${safeId}/demo-${hash.slice(0, 12)}.webp`;
}

function buildDownloadUrl(bucket, objectName, token) {
  return (
    `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket)}` +
    `/o/${encodeURIComponent(objectName)}?alt=media&token=${encodeURIComponent(token)}`
  );
}

async function downloadGif(url) {
  const response = await fetch(url, { redirect: "follow" });
  if (!response.ok) {
    throw new Error(`Could not download GIF (${response.status}): ${url}`);
  }
  const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("image/gif")) {
    throw new Error(`Expected image/gif but received ${contentType || "unknown"}.`);
  }
  const declaredSize = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredSize) && declaredSize > MAX_SOURCE_BYTES) {
    throw new Error(`GIF exceeds ${MAX_SOURCE_BYTES} bytes: ${url}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > MAX_SOURCE_BYTES) {
    throw new Error(`GIF exceeds ${MAX_SOURCE_BYTES} bytes: ${url}`);
  }
  return bytes;
}

async function encodeWebp(sourceBytes) {
  const sharp = require("sharp");
  const attempts = [
    { width: 720, quality: 80, effort: 4 },
    { width: 600, quality: 72, effort: 5 },
    { width: 480, quality: 68, effort: 6 },
  ];
  let lastResult;
  for (const attempt of attempts) {
    const result = await sharp(sourceBytes, {
      animated: true,
      limitInputPixels: 40_000_000,
    })
      .resize({
        width: attempt.width,
        withoutEnlargement: true,
        fit: "inside",
      })
      .webp({
        quality: attempt.quality,
        effort: attempt.effort,
        loop: 0,
      })
      .toBuffer({ resolveWithObject: true });
    lastResult = result;
    if (result.data.length <= TARGET_BYTES) break;
  }
  if (!lastResult || lastResult.data.length > TARGET_BYTES) {
    throw new Error(
      `Animated WebP remains larger than ${TARGET_BYTES} bytes after optimization.`,
    );
  }
  return {
    bytes: lastResult.data,
    width: lastResult.info.width,
    height:
      lastResult.info.pageHeight ??
      Math.round(lastResult.info.height / (lastResult.info.pages ?? 1)),
    frameCount: lastResult.info.pages ?? 1,
    size: lastResult.data.length,
  };
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const body = await response.text();
  let decoded;
  try {
    decoded = body ? JSON.parse(body) : null;
  } catch (_) {
    decoded = null;
  }
  if (!response.ok) {
    const detail = decoded?.error?.message ?? body.slice(0, 300);
    const error = new Error(`${response.status}: ${detail}`);
    error.status = response.status;
    throw error;
  }
  return decoded;
}

async function existingObject(bucket, objectName, accessToken) {
  const url =
    `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(bucket)}` +
    `/o/${encodeURIComponent(objectName)}`;
  try {
    return await requestJson(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

async function ensureExistingObjectMetadata({
  bucket,
  objectName,
  object,
  accessToken,
  downloadToken,
  sourceUrl,
  sourceExerciseId,
}) {
  const existingToken = object.metadata?.firebaseStorageDownloadTokens
    ?.split(",")
    .map((value) => value.trim())
    .find(Boolean);
  const token = existingToken || downloadToken;
  if (
    existingToken &&
    object.contentType === CONTENT_TYPE &&
    object.cacheControl === CACHE_CONTROL
  ) {
    return token;
  }
  const url =
    `https://storage.googleapis.com/storage/v1/b/${encodeURIComponent(bucket)}` +
    `/o/${encodeURIComponent(objectName)}`;
  await requestJson(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify({
      contentType: CONTENT_TYPE,
      cacheControl: CACHE_CONTROL,
      metadata: {
        ...(object.metadata ?? {}),
        firebaseStorageDownloadTokens: token,
        sourceProvider: "exercisedb_v1_oss",
        sourceExerciseId,
        sourceUrl,
      },
    }),
  });
  return token;
}

async function uploadWebp({
  bucket,
  objectName,
  bytes,
  accessToken,
  downloadToken,
  sourceUrl,
  sourceExerciseId,
}) {
  const object = await existingObject(bucket, objectName, accessToken);
  if (object) {
    return ensureExistingObjectMetadata({
      bucket,
      objectName,
      object,
      accessToken,
      downloadToken,
      sourceUrl,
      sourceExerciseId,
    });
  }

  const boundary = `fittrack-${crypto.randomBytes(12).toString("hex")}`;
  const metadata = {
    name: objectName,
    contentType: CONTENT_TYPE,
    cacheControl: CACHE_CONTROL,
    metadata: {
      firebaseStorageDownloadTokens: downloadToken,
      sourceProvider: "exercisedb_v1_oss",
      sourceExerciseId,
      sourceUrl,
    },
  };
  const body = Buffer.concat([
    Buffer.from(
      `--${boundary}\r\n` +
        "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
        `${JSON.stringify(metadata)}\r\n` +
        `--${boundary}\r\n` +
        `Content-Type: ${CONTENT_TYPE}\r\n\r\n`,
      "utf8",
    ),
    bytes,
    Buffer.from(`\r\n--${boundary}--\r\n`, "utf8"),
  ]);
  const url =
    `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(bucket)}` +
    "/o?uploadType=multipart";
  await requestJson(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": `multipart/related; boundary=${boundary}`,
      "Content-Length": String(body.length),
    },
    body,
  });
  return downloadToken;
}

async function storeExerciseMedia(match, options) {
  const sourceBytes = await downloadGif(match.gifUrl);
  const webp = await encodeWebp(sourceBytes);
  const hash = contentHash(webp.bytes);
  const objectName = buildObjectName(match.firestoreId, hash);
  const proposedToken = stableDownloadToken(hash);
  const token = await uploadWebp({
    bucket: options.bucket,
    objectName,
    bytes: webp.bytes,
    accessToken: options.accessToken,
    downloadToken: proposedToken,
    sourceUrl: match.gifUrl,
    sourceExerciseId: match.exerciseDbId,
  });
  return {
    ...match,
    storedMedia: {
      downloadUrl: buildDownloadUrl(options.bucket, objectName, token),
      storagePath: objectName,
      contentType: CONTENT_TYPE,
      cacheControl: CACHE_CONTROL,
      width: webp.width,
      height: webp.height,
      frameCount: webp.frameCount,
      size: webp.size,
      sourceSize: sourceBytes.length,
      contentHash: hash,
    },
  };
}

async function storeExerciseMediaBatch(matches, options) {
  const stored = [];
  for (const match of matches) {
    stored.push(await storeExerciseMedia(match, options));
    console.log(
      `Stored ${match.firestoreId}: ${stored.at(-1).storedMedia.storagePath}`,
    );
  }
  return stored;
}

module.exports = {
  CACHE_CONTROL,
  CONTENT_TYPE,
  buildDownloadUrl,
  buildObjectName,
  contentHash,
  encodeWebp,
  stableDownloadToken,
  storageBucketForProject,
  storeExerciseMediaBatch,
};
