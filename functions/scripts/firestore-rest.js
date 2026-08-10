const API_ROOT = "https://firestore.googleapis.com/v1";

function restEnabled() {
  return Boolean(process.env.FIREBASE_CLI_ACCESS_TOKEN?.trim());
}

function endpoint(project, suffix) {
  const separator = suffix.startsWith(":") ? "" : "/";
  return `${API_ROOT}/projects/${encodeURIComponent(project)}/databases/(default)/documents${separator}${suffix}`;
}

function documentName(project, collection, id) {
  return `projects/${project}/databases/(default)/documents/${collection}/${encodeURIComponent(id)}`;
}

function firestoreValue(value) {
  if (value === null || value === undefined) return { nullValue: "NULL_VALUE" };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(firestoreValue) } };
  }
  if (typeof value === "object") {
    return {
      mapValue: {
        fields: Object.fromEntries(
          Object.entries(value).map(([key, item]) => [key, firestoreValue(item)]),
        ),
      },
    };
  }
  throw new Error(`Unsupported Firestore value type: ${typeof value}`);
}

function firestoreDocument(project, collection, id, data) {
  return {
    name: documentName(project, collection, id),
    fields: Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, firestoreValue(value)]),
    ),
  };
}

async function restRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.FIREBASE_CLI_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });
  const body = await response.text();
  let decoded;
  try {
    decoded = body ? JSON.parse(body) : null;
  } catch (_) {
    decoded = body;
  }
  if (!response.ok) {
    const detail = decoded?.error?.message ?? response.statusText;
    throw new Error(`Firestore REST ${response.status}: ${detail}`);
  }
  return decoded;
}

async function findExistingDocuments(project, collection, ids) {
  const snapshots = await Promise.all(
    ids.map(async (id) => {
      const response = await fetch(
        endpoint(project, `${collection}/${encodeURIComponent(id)}`),
        {
          headers: {
            Authorization: `Bearer ${process.env.FIREBASE_CLI_ACCESS_TOKEN}`,
          },
        },
      );
      if (response.status === 404) return null;
      if (!response.ok) {
        throw new Error(
          `Firestore REST ${response.status}: ${await response.text()}`,
        );
      }
      return id;
    }),
  );
  return snapshots.filter(Boolean);
}

async function createDocuments(project, collection, records) {
  const writes = records.map(({ id, data }) => ({
    update: firestoreDocument(project, collection, id, data),
    currentDocument: { exists: false },
  }));
  // Firestore's REST commit endpoint rejects payloads above 10 MiB. Keep a
  // safety margin so a fully expanded route catalog can be published in
  // several atomic batches without changing document contents.
  const maxCommitBytes = 8 * 1024 * 1024;
  let chunk = [];
  const commit = async (batch) => {
    if (batch.length === 0) return;
    await restRequest(endpoint(project, ":commit"), {
      method: "POST",
      body: JSON.stringify({ writes: batch }),
    });
  };
  for (const write of writes) {
    const candidate = [...chunk, write];
    if (
      chunk.length > 0 &&
      Buffer.byteLength(JSON.stringify({ writes: candidate }), "utf8") >
        maxCommitBytes
    ) {
      await commit(chunk);
      chunk = [write];
    } else {
      chunk = candidate;
    }
  }
  await commit(chunk);
}

module.exports = {
  createDocuments,
  findExistingDocuments,
  restEnabled,
};
