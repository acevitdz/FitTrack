const fs = require("node:fs");
const path = require("node:path");

const FIRESTORE_API_ROOT = "https://firestore.googleapis.com/v1";
const DEFAULT_MAPPING = path.resolve(
  __dirname,
  "../data/exercise-duplicate-canonical-map.json",
);
const DEFAULT_REPORT = path.resolve(
  __dirname,
  "../../docs/exercise-deduplication-report.json",
);

function parseArguments(argv) {
  const valueOf = (name) => {
    const prefix = `--${name}=`;
    return argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
  };
  return {
    help: argv.includes("--help") || argv.includes("-h"),
    commit: argv.includes("--commit"),
    project: valueOf("project")?.trim(),
    confirmedProject: valueOf("confirm-project")?.trim(),
    mapping: path.resolve(valueOf("mapping") ?? DEFAULT_MAPPING),
    report: path.resolve(valueOf("report") ?? DEFAULT_REPORT),
  };
}

function decodeFirestoreValue(value) {
  if (!value || typeof value !== "object") return undefined;
  if ("nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("referenceValue" in value) return value.referenceValue;
  if ("arrayValue" in value) {
    return (value.arrayValue.values ?? []).map(decodeFirestoreValue);
  }
  if ("mapValue" in value) {
    return Object.fromEntries(
      Object.entries(value.mapValue.fields ?? {}).map(([key, item]) => [
        key,
        decodeFirestoreValue(item),
      ]),
    );
  }
  return undefined;
}

function decodeFirestoreDocument(document) {
  return {
    id: decodeURIComponent(document.name.split("/").at(-1)),
    name: document.name,
    updateTime: document.updateTime,
    data: Object.fromEntries(
      Object.entries(document.fields ?? {}).map(([key, value]) => [
        key,
        decodeFirestoreValue(value),
      ]),
    ),
  };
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
          Object.entries(value).map(([key, item]) => [
            key,
            firestoreValue(item),
          ]),
        ),
      },
    };
  }
  throw new Error(`Unsupported Firestore value type: ${typeof value}`);
}

function firestoreEndpoint(project, suffix = "") {
  const root =
    `${FIRESTORE_API_ROOT}/projects/${encodeURIComponent(project)}` +
    "/databases/(default)/documents";
  if (!suffix) return root;
  return suffix.startsWith(":") ? `${root}${suffix}` : `${root}/${suffix}`;
}

function firebaseHeaders() {
  const token = process.env.FIREBASE_CLI_ACCESS_TOKEN?.trim();
  if (!token) throw new Error("FIREBASE_CLI_ACCESS_TOKEN is required.");
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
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

async function loadCollection(project, collection) {
  const documents = [];
  let pageToken;
  do {
    const url = new URL(
      firestoreEndpoint(project, encodeURIComponent(collection)),
    );
    url.searchParams.set("pageSize", "300");
    url.searchParams.set("showMissing", "false");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const response = await requestJson(url, { headers: firebaseHeaders() });
    documents.push(...(response.documents ?? []).map(decodeFirestoreDocument));
    pageToken = response.nextPageToken;
  } while (pageToken);
  return documents;
}

const VIETNAMESE_MARKS =
  /[ăâđêôơưĂÂĐÊÔƠƯàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/u;
const VIETNAMESE_WORDS = new Set([
  "bai",
  "buoc",
  "chan",
  "chuyen",
  "co",
  "dau",
  "day",
  "dung",
  "duoi",
  "giu",
  "goi",
  "ha",
  "hai",
  "hit",
  "hong",
  "keo",
  "khuyu",
  "lung",
  "may",
  "nang",
  "nam",
  "nguc",
  "nguoi",
  "nhip",
  "noi",
  "roi",
  "sau",
  "thang",
  "tho",
  "thuc",
  "tu",
  "vai",
]);

function normalizeVietnamese(value) {
  return String(value ?? "")
    .toLowerCase()
    .replaceAll("đ", "d")
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function containsVietnamese(value) {
  const text = String(value ?? "").trim();
  if (!text) return false;
  if (VIETNAMESE_MARKS.test(text)) return true;
  const matches = normalizeVietnamese(text)
    .split(" ")
    .filter((token) => VIETNAMESE_WORDS.has(token));
  return new Set(matches).size >= 2;
}

function stringValues(value) {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(stringValues);
  return [];
}

function analyzeVietnameseContent(data) {
  const name = [data.name, data.englishName].filter(Boolean);
  const guidance = [
    ...stringValues(data.instructions),
    ...stringValues(data.commonMistakes),
    ...stringValues(data.quickTip),
    ...stringValues(data.description),
  ];
  const nameVietnamese = name.some(containsVietnamese);
  const guidanceVietnamese = guidance.some(containsVietnamese);
  return {
    isVietnamese: nameVietnamese || guidanceVietnamese,
    nameVietnamese,
    guidanceVietnamese,
    vietnameseTextCount: [...name, ...guidance].filter(containsVietnamese).length,
  };
}

function collectExerciseReferences(value, counts = new Map()) {
  if (Array.isArray(value)) {
    for (const item of value) collectExerciseReferences(item, counts);
    return counts;
  }
  if (!value || typeof value !== "object") return counts;
  for (const [key, item] of Object.entries(value)) {
    if (key === "exerciseId" && typeof item === "string") {
      counts.set(item, (counts.get(item) ?? 0) + 1);
    } else {
      collectExerciseReferences(item, counts);
    }
  }
  return counts;
}

function loadMapping(mappingPath) {
  const decoded = JSON.parse(fs.readFileSync(mappingPath, "utf8"));
  if (
    decoded.schemaVersion !== 1 ||
    !decoded.groups ||
    typeof decoded.groups !== "object"
  ) {
    throw new Error("Duplicate mapping must use schemaVersion 1 and groups.");
  }
  return decoded;
}

function valuesEqual(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function visibilityFields(canonicalId, isCanonical) {
  return {
    canonicalExerciseId: canonicalId,
    isDuplicate: !isCanonical,
    isLibraryVisible: isCanonical,
    duplicateReason: isCanonical ? null : "same_exercisedb_id",
  };
}

function fieldsAreCurrent(data, fields) {
  return Object.entries(fields).every(([key, value]) =>
    valuesEqual(data[key], value),
  );
}

function buildDuplicatePlan(exercises, programVersions, mapping) {
  const referenceCounts = new Map();
  for (const version of programVersions) {
    collectExerciseReferences(version.data, referenceCounts);
  }

  const grouped = new Map();
  for (const document of exercises) {
    const sourceId = document.data.imageSourceExerciseId;
    const eligible =
      document.data.ownerId == null &&
      document.data.isActive !== false &&
      document.data.catalogStatus !== "draft" &&
      typeof sourceId === "string" &&
      sourceId.trim();
    if (!eligible) continue;
    const group = grouped.get(sourceId) ?? [];
    group.push(document);
    grouped.set(sourceId, group);
  }
  const duplicateGroups = new Map(
    [...grouped].filter(([, documents]) => documents.length > 1),
  );
  const mappedIds = new Set(Object.keys(mapping.groups));
  const missingMappings = [...duplicateGroups.keys()].filter(
    (sourceId) => !mappedIds.has(sourceId),
  );
  const staleMappings = [...mappedIds].filter(
    (sourceId) => !duplicateGroups.has(sourceId),
  );
  if (missingMappings.length || staleMappings.length) {
    throw new Error(
      `Duplicate mapping mismatch. Missing: ${missingMappings.join(", ") || "none"}; ` +
        `stale: ${staleMappings.join(", ") || "none"}.`,
    );
  }

  const records = [];
  const groups = [];
  for (const [sourceId, documents] of duplicateGroups) {
    const configuration = mapping.groups[sourceId];
    const canonical = documents.find(
      (document) => document.id === configuration.canonicalId,
    );
    if (!canonical) {
      throw new Error(
        `Canonical ${configuration.canonicalId} is not in duplicate group ${sourceId}.`,
      );
    }

    const analyses = documents.map((document) => ({
      document,
      language: analyzeVietnameseContent(document.data),
    }));
    const existingVietnamese = analyses.filter(
      (entry) => entry.language.isVietnamese,
    );
    const localizedContent = configuration.localizedContent ?? null;
    if (existingVietnamese.length === 0 && !localizedContent) {
      throw new Error(
        `Group ${sourceId} has no Vietnamese exercise. Add localizedContent for ` +
          `${canonical.id} before committing.`,
      );
    }
    const effectiveCanonicalData = {
      ...canonical.data,
      ...(localizedContent ?? {}),
    };
    const canonicalLanguage = analyzeVietnameseContent(effectiveCanonicalData);
    if (
      !canonicalLanguage.nameVietnamese ||
      !canonicalLanguage.guidanceVietnamese
    ) {
      throw new Error(
        `Canonical ${canonical.id} in group ${sourceId} must have a ` +
          "Vietnamese name and Vietnamese guidance.",
      );
    }

    const members = [];
    for (const entry of analyses) {
      const isCanonical = entry.document.id === canonical.id;
      const fields = {
        ...(isCanonical && localizedContent ? localizedContent : {}),
        ...visibilityFields(canonical.id, isCanonical),
      };
      const status = fieldsAreCurrent(entry.document.data, fields)
        ? "already_current"
        : "update";
      const record = {
        sourceExerciseId: sourceId,
        firestoreId: entry.document.id,
        firestoreDocumentName: entry.document.name,
        firestoreUpdateTime: entry.document.updateTime,
        canonicalId: canonical.id,
        isCanonical,
        isActive: entry.document.data.isActive !== false,
        referenceCount: referenceCounts.get(entry.document.id) ?? 0,
        language: entry.language,
        localizedContent:
          isCanonical && localizedContent ? localizedContent : undefined,
        fields,
        status,
      };
      records.push(record);
      members.push({
        firestoreId: record.firestoreId,
        name: entry.document.data.name ?? "",
        isCanonical,
        willBeLibraryVisible: isCanonical,
        isActive: record.isActive,
        referenceCount: record.referenceCount,
        language: record.language,
        status,
      });
    }
    groups.push({
      sourceExerciseId: sourceId,
      canonicalId: canonical.id,
      canonicalName: effectiveCanonicalData.name ?? "",
      existingVietnameseCandidates: existingVietnamese.length,
      translatedCanonical: existingVietnamese.length === 0,
      localizedCanonical: Boolean(localizedContent),
      canonicalLanguage,
      members,
    });
  }

  const hiddenReferencedExerciseCount = records.filter(
    (record) => !record.isCanonical && record.referenceCount > 0,
  ).length;
  return {
    records,
    groups,
    referenceCounts,
    summary: {
      firestoreExerciseCount: exercises.length,
      programVersionCount: programVersions.length,
      referencedExerciseIdCount: referenceCounts.size,
      duplicateGroupCount: groups.length,
      duplicateRecordCount: records.length,
      canonicalRecordCount: groups.length,
      hiddenDuplicateCount: records.filter((record) => !record.isCanonical)
        .length,
      groupsWithVietnamese: groups.filter(
        (group) => group.existingVietnameseCandidates > 0,
      ).length,
      groupsTranslated: groups.filter((group) => group.translatedCanonical)
        .length,
      groupsLocalized: groups.filter((group) => group.localizedCanonical).length,
      groupsWithoutVietnamese: groups.filter(
        (group) => group.existingVietnameseCandidates === 0,
      ).length,
      hiddenReferencedExerciseCount,
      selectedForUpdate: records.filter((record) => record.status === "update")
        .length,
    },
  };
}

async function commitRecords(project, records, updatedAt) {
  if (records.length === 0) return;
  const writes = records.map((record) => {
    const fields = {
      ...record.fields,
      dedupeUpdatedAt: updatedAt,
      dedupeUpdatedBy: "codex_vietnamese_canonical_dedupe",
    };
    return {
      update: {
        name: record.firestoreDocumentName,
        fields: Object.fromEntries(
          Object.entries(fields).map(([key, value]) => [
            key,
            firestoreValue(value),
          ]),
        ),
      },
      updateMask: { fieldPaths: Object.keys(fields) },
      currentDocument: { updateTime: record.firestoreUpdateTime },
    };
  });
  await requestJson(firestoreEndpoint(project, ":commit"), {
    method: "POST",
    headers: firebaseHeaders(),
    body: JSON.stringify({ writes }),
  });
}

function writeReport(reportPath, report) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
}

function printHelp() {
  console.log(`Usage:
  node scripts/dedupe-exercises.js --project=<firebase-project>
  node scripts/dedupe-exercises.js --project=<firebase-project> --commit \\
    --confirm-project=<firebase-project>

The command keeps one Vietnamese canonical record for each duplicated
imageSourceExerciseId. Other records remain active but are hidden from the
exercise library.`);
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) return printHelp();
  if (!options.project) throw new Error("--project is required.");
  if (options.commit && options.confirmedProject !== options.project) {
    throw new Error("--confirm-project must exactly match --project.");
  }

  const mapping = loadMapping(options.mapping);
  const [exercises, programVersions] = await Promise.all([
    loadCollection(options.project, "exercises"),
    loadCollection(options.project, "programVersions"),
  ]);
  const plan = buildDuplicatePlan(exercises, programVersions, mapping);
  const selected = plan.records.filter((record) => record.status === "update");
  const generatedAt = new Date().toISOString();
  const report = {
    generatedAt,
    project: options.project,
    policy: mapping.policy,
    summary: {
      ...plan.summary,
      committed: false,
      verified: 0,
    },
    groups: plan.groups,
  };
  writeReport(options.report, report);

  console.log(
    `Firestore: ${exercises.length} exercises; ${programVersions.length} program versions.`,
  );
  console.log(
    `Duplicates: ${plan.summary.duplicateGroupCount} groups, ` +
      `${plan.summary.duplicateRecordCount} records, ` +
      `${plan.summary.hiddenDuplicateCount} records to hide.`,
  );
  console.log(
    `Vietnamese groups: ${plan.summary.groupsWithVietnamese}; ` +
      `translations needed: ${plan.summary.groupsWithoutVietnamese}; ` +
      `canonicals localized: ${plan.summary.groupsLocalized}; ` +
      `selected updates: ${selected.length}.`,
  );
  if (!options.commit) {
    console.log(`Dry-run only. Report: ${options.report}`);
    return report;
  }

  await commitRecords(options.project, selected, generatedAt);
  const updatedExercises = await loadCollection(options.project, "exercises");
  const updatedById = new Map(
    updatedExercises.map((document) => [document.id, document]),
  );
  const verified = selected.filter((record) => {
    const updated = updatedById.get(record.firestoreId);
    return (
      updated &&
      updated.data.isActive !== false &&
      fieldsAreCurrent(updated.data, record.fields)
    );
  }).length;
  if (verified !== selected.length) {
    throw new Error(`Verified ${verified}/${selected.length} dedupe updates.`);
  }
  report.summary.committed = true;
  report.summary.verified = verified;
  writeReport(options.report, report);
  console.log(`Updated and verified ${verified} exercise record(s).`);
  console.log(`Report: ${options.report}`);
  return report;
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = {
  analyzeVietnameseContent,
  buildDuplicatePlan,
  collectExerciseReferences,
  containsVietnamese,
  decodeFirestoreDocument,
  parseArguments,
  visibilityFields,
};
