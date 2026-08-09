const assert = require("node:assert/strict");
const test = require("node:test");

const {
  CACHE_CONTROL,
  buildDownloadUrl,
  buildObjectName,
  contentHash,
  stableDownloadToken,
  storageBucketForProject,
} = require("../scripts/exercise-media-storage");

test("buildObjectName creates a versioned immutable WebP path", () => {
  const hash = contentHash(Buffer.from("fittrack-media"));
  assert.match(
    buildObjectName("push/up", hash),
    /^exercise-templates\/push-up\/demo-[a-f0-9]{12}\.webp$/,
  );
});

test("stableDownloadToken is deterministic and URL-safe", () => {
  const hash = contentHash(Buffer.from("same-content"));
  const token = stableDownloadToken(hash);
  assert.equal(token, stableDownloadToken(hash));
  assert.match(
    token,
    /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/,
  );
});

test("download URL and bucket follow Firebase Storage conventions", () => {
  const bucket = storageBucketForProject("fittrack-demo");
  assert.equal(bucket, "fittrack-demo.firebasestorage.app");
  assert.equal(CACHE_CONTROL, "public,max-age=31536000,immutable");
  assert.equal(
    buildDownloadUrl(
      bucket,
      "exercise-templates/push-up/demo-v1.webp",
      "token-value",
    ),
    "https://firebasestorage.googleapis.com/v0/b/fittrack-demo.firebasestorage.app/o/exercise-templates%2Fpush-up%2Fdemo-v1.webp?alt=media&token=token-value",
  );
});
