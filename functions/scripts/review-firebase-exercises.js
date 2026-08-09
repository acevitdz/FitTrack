const fs = require("node:fs");
const path = require("node:path");

const FIRESTORE_API_ROOT = "https://firestore.googleapis.com/v1";
const DEFAULT_SOURCE_CACHE = path.resolve(
  __dirname,
  "../../build/exercisedb-v1-oss-cache.json",
);
const DEFAULT_AUTHORED_INPUT = path.resolve(
  __dirname,
  "../data/firebase-required-authored-exercises.json",
);
const DEFAULT_REPORT = path.resolve(
  __dirname,
  "../../docs/exercise-catalog-review-report.json",
);
const REVIEWER = "codex_assisted_fittrack_catalog_review";

const MUSCLE_LABELS = {
  nguc: "Ngực",
  bung: "Bụng",
  dui_truoc: "Đùi trước",
  mong: "Mông",
  vai_giua: "Vai",
  lung_tren: "Lưng trên",
  tay_sau: "Tay sau",
  tay_truoc: "Tay trước",
  dui_sau: "Đùi sau",
  vai_truoc: "Vai",
  bap_chan: "Bắp chân",
  lung_duoi: "Lưng dưới",
  vai_sau: "Vai",
  toan_than: "Toàn thân",
};

const DIFFICULTY_LABELS = {
  beginner: "Cơ bản",
  intermediate: "Trung bình",
  advanced: "Nâng cao",
  expert: "Nâng cao",
};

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
    sourceCache: path.resolve(valueOf("source-cache") ?? DEFAULT_SOURCE_CACHE),
    authoredInput: path.resolve(valueOf("authored-input") ?? DEFAULT_AUTHORED_INPUT),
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
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const response = await requestJson(url, { headers: firebaseHeaders() });
    documents.push(...(response.documents ?? []).map(decodeFirestoreDocument));
    pageToken = response.nextPageToken;
  } while (pageToken);
  return documents;
}

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function normalizeTextList(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => String(item ?? "").trim())
    .filter(Boolean);
}

function sourceExerciseMap(cachePath) {
  const decoded = JSON.parse(fs.readFileSync(cachePath, "utf8"));
  const exercises = Array.isArray(decoded) ? decoded : decoded.exercises;
  if (!Array.isArray(exercises)) {
    throw new Error("ExerciseDB source cache must contain an exercises list.");
  }
  return new Map(exercises.map((exercise) => [exercise.exerciseId, exercise]));
}

function authoredExerciseMap(inputPath) {
  const decoded = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  if (!Array.isArray(decoded.exercises)) {
    throw new Error("Authored input must contain an exercises list.");
  }
  return new Map(decoded.exercises.map((exercise) => [exercise.id, exercise]));
}

function muscleLabel(value) {
  const normalized = String(value ?? "").trim();
  return MUSCLE_LABELS[normalized] ?? (normalized || "Toàn thân");
}

function difficultyLabel(value) {
  const normalized = String(value ?? "").trim();
  return DIFFICULTY_LABELS[normalized] ?? (normalized || "Cơ bản");
}

function equipmentLabel(sourceEquipment, legacyEquipment) {
  const normalized = String(sourceEquipment ?? "").trim().toLowerCase();
  if (
    normalized === "body weight" ||
    normalized === "bodyweight" ||
    normalized === "body only"
  ) {
    return "Không dụng cụ";
  }
  if (normalized.includes("dumbbell")) return "Tạ đơn";
  if (normalized.includes("barbell")) return "Đòn tạ";
  if (normalized.includes("kettlebell")) return "Tạ ấm";
  if (normalized.includes("cable")) return "Máy cáp";
  if (normalized.includes("band")) return "Dây kháng lực";
  if (normalized.includes("ez ")) return "Thanh EZ";
  if (
    normalized.includes("machine") ||
    normalized.includes("sled") ||
    normalized.includes("bike")
  ) {
    return "Máy tập";
  }
  if (normalized.includes("ball")) return "Bóng tập";
  const legacyValues = Array.isArray(legacyEquipment)
    ? legacyEquipment
    : [legacyEquipment];
  if (legacyValues.includes("khong_dung_cu")) return "Không dụng cụ";
  return "Dụng cụ khác";
}

function suggestedReps(difficulty) {
  return difficulty === "Nâng cao" ? 8 : difficulty === "Trung bình" ? 10 : 12;
}

function normalizeLegacyExercise(document, source, reviewedAt) {
  if (!source) {
    throw new Error(
      `Missing ExerciseDB source ${document.data.imageSourceExerciseId} for ${document.id}.`,
    );
  }
  const difficulty = difficultyLabel(document.data.difficulty);
  const equipment = equipmentLabel(
    source.equipments?.[0],
    document.data.equipment,
  );
  const contentUsesExerciseDb =
    document.data.contentSourceProvider === "exercisedb_v1_oss";
  const publish = !contentUsesExerciseDb;
  const secondaryMuscles = normalizeTextList(document.data.secondaryMuscles).map(
    muscleLabel,
  );
  return {
    id: document.id,
    name: String(document.data.name).trim(),
    englishName: String(document.data.englishName ?? source.name).trim(),
    muscleGroup: muscleLabel(
      document.data.primaryMuscle ?? document.data.muscleGroup,
    ),
    difficulty,
    equipment,
    location: equipment === "Không dụng cụ" ? "Tại nhà" : "Phòng tập",
    description: String(document.data.description ?? "").trim(),
    secondaryMuscles,
    instructions: normalizeTextList(document.data.instructions),
    commonMistakes: normalizeTextList(document.data.commonMistakes),
    suggestedSets: 3,
    suggestedReps: suggestedReps(difficulty),
    isActive: publish,
    isLibraryVisible: document.data.isLibraryVisible !== false,
    sourceProvider: publish
      ? "fittrack_authored"
      : document.data.contentSourceProvider,
    sourceExerciseId: publish
      ? document.id
      : document.data.contentSourceExerciseId,
    sourceUrl: publish ? null : document.data.contentSourceUrl,
    license: publish ? "fittrack-authored" : null,
    sourceUpdatedAt:
      document.data.contentUpdatedAt ??
      document.data.updatedAt ??
      document.data.createdAt ??
      null,
    reviewedAt,
    reviewedBy: REVIEWER,
    catalogStatus: publish ? "published" : "draft",
    reviewStatus: publish ? "approved" : "requires_source_license_review",
    reviewNotes: publish
      ? "Automated schema normalization with Vietnamese instructions and common mistakes retained; external media provenance remains separate."
      : "Content was imported from ExerciseDB V1 OSS. Keep draft until dataset/content redistribution terms are explicitly documented.",
    updatedAt: reviewedAt,
    publishedAt: publish ? reviewedAt : null,
    publishedBy: publish ? REVIEWER : null,
  };
}

function normalizeAuthoredExercise(exercise, reviewedAt) {
  return {
    ...exercise,
    reviewedAt,
    reviewedBy: exercise.reviewedBy ?? REVIEWER,
    catalogStatus: "published",
    reviewStatus: "approved",
    isActive: true,
    isLibraryVisible: exercise.isLibraryVisible !== false,
    updatedAt: reviewedAt,
    publishedAt: reviewedAt,
    publishedBy: exercise.reviewedBy ?? REVIEWER,
    imageUrl: null,
    imageSourceProvider: null,
    imageSourceExerciseId: null,
    imageSourceUrl: null,
    imageMediaType: null,
    contentSourceProvider: null,
    contentSourceExerciseId: null,
    contentSourceUrl: null,
    contentUpdatedAt: null,
    sourceInstructions: null,
  };
}

function validatePublishedExercise(exercise) {
  const errors = [];
  for (const field of [
    "id",
    "name",
    "englishName",
    "muscleGroup",
    "difficulty",
    "equipment",
    "location",
    "sourceProvider",
    "sourceExerciseId",
    "license",
    "reviewedAt",
    "reviewedBy",
  ]) {
    if (!isText(exercise[field])) errors.push(`${field}_missing`);
  }
  if (!Array.isArray(exercise.instructions) || exercise.instructions.length < 2) {
    errors.push("instructions_incomplete");
  }
  if (
    !Array.isArray(exercise.commonMistakes) ||
    exercise.commonMistakes.length < 1
  ) {
    errors.push("common_mistakes_missing");
  }
  if (!Number.isInteger(exercise.suggestedSets) || exercise.suggestedSets < 1) {
    errors.push("suggested_sets_invalid");
  }
  if (!Number.isInteger(exercise.suggestedReps) || exercise.suggestedReps < 1) {
    errors.push("suggested_reps_invalid");
  }
  if (exercise.catalogStatus !== "published") {
    errors.push("catalog_status_not_published");
  }
  if (exercise.isActive !== true) errors.push("exercise_not_active");
  return errors;
}

function collectExerciseReferences(value, ids = new Set()) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectExerciseReferences(item, ids));
    return ids;
  }
  if (!value || typeof value !== "object") return ids;
  for (const [key, item] of Object.entries(value)) {
    if (key === "exerciseId" && typeof item === "string") ids.add(item);
    collectExerciseReferences(item, ids);
  }
  return ids;
}

function valuesEqual(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function buildReviewPlan({
  exercises,
  programVersions,
  sourceById,
  authoredById,
  reviewedAt,
}) {
  const byId = new Map(exercises.map((document) => [document.id, document]));
  const records = [];
  const projected = new Map(
    exercises.map((document) => [document.id, { ...document.data }]),
  );

  for (const document of exercises) {
    if (document.data.catalogStatus === "published") {
      const errors = validatePublishedExercise(document.data);
      if (errors.length > 0) {
        throw new Error(
          `Published exercise ${document.id} failed review: ${errors.join(", ")}.`,
        );
      }
      continue;
    }
    const authored = authoredById.get(document.id);
    const patch = authored
      ? normalizeAuthoredExercise(authored, reviewedAt)
      : normalizeLegacyExercise(
          document,
          sourceById.get(document.data.imageSourceExerciseId),
          reviewedAt,
        );
    if (patch.catalogStatus === "published") {
      const errors = validatePublishedExercise(patch);
      if (errors.length > 0) {
        throw new Error(
          `Normalized exercise ${document.id} failed review: ${errors.join(", ")}.`,
        );
      }
    }
    const before = Object.fromEntries(
      Object.keys(patch).map((key) => [key, document.data[key] ?? null]),
    );
    projected.set(document.id, { ...document.data, ...patch });
    records.push({
      id: document.id,
      operation: "update",
      updateTime: document.updateTime,
      outcome:
        patch.catalogStatus === "published" ? "approved" : "kept_as_draft",
      before,
      patch,
    });
  }

  for (const [id, authored] of authoredById) {
    if (byId.has(id)) continue;
    const data = normalizeAuthoredExercise(authored, reviewedAt);
    const errors = validatePublishedExercise(data);
    if (errors.length > 0) {
      throw new Error(
        `Authored exercise ${id} failed review: ${errors.join(", ")}.`,
      );
    }
    projected.set(id, data);
    records.push({
      id,
      operation: "create",
      outcome: "approved",
      before: null,
      patch: data,
    });
  }

  const referencedIds = new Set();
  programVersions.forEach((version) =>
    collectExerciseReferences(version.data, referencedIds),
  );
  const referenceFailures = [...referencedIds]
    .sort()
    .filter((id) => {
      const exercise = projected.get(id);
      return (
        !exercise ||
        exercise.catalogStatus !== "published" ||
        exercise.isActive !== true ||
        validatePublishedExercise(exercise).length > 0
      );
    });
  if (referenceFailures.length > 0) {
    throw new Error(
      `Program references are not publishable: ${referenceFailures.join(", ")}.`,
    );
  }

  return {
    records,
    projected,
    referencedIds: [...referencedIds].sort(),
  };
}

function documentName(project, id) {
  return `projects/${project}/databases/(default)/documents/exercises/${encodeURIComponent(id)}`;
}

function writeForRecord(project, record) {
  const fields = Object.fromEntries(
    Object.entries(record.patch).map(([key, value]) => [
      key,
      firestoreValue(value),
    ]),
  );
  const update = {
    name: documentName(project, record.id),
    fields,
  };
  if (record.operation === "create") {
    return { update, currentDocument: { exists: false } };
  }
  return {
    update,
    updateMask: { fieldPaths: Object.keys(record.patch).sort() },
    currentDocument: { updateTime: record.updateTime },
  };
}

async function commitReviewPlan(project, records) {
  if (records.length > 500) {
    throw new Error("Review plan exceeds the Firestore 500-write commit limit.");
  }
  await requestJson(firestoreEndpoint(project, ":commit"), {
    method: "POST",
    headers: firebaseHeaders(),
    body: JSON.stringify({
      writes: records.map((record) => writeForRecord(project, record)),
    }),
  });
}

function summarize(projected, records) {
  const values = [...projected.values()];
  return {
    projectedExerciseCount: values.length,
    projectedPublishedActiveCount: values.filter(
      (exercise) =>
        exercise.catalogStatus === "published" && exercise.isActive === true,
    ).length,
    projectedDraftCount: values.filter(
      (exercise) => exercise.catalogStatus === "draft",
    ).length,
    projectedLibraryVisibleCount: values.filter(
      (exercise) =>
        exercise.catalogStatus === "published" &&
        exercise.isActive === true &&
        exercise.isLibraryVisible !== false,
    ).length,
    selectedForUpdate: records.filter(
      (record) => record.operation === "update",
    ).length,
    selectedForCreate: records.filter(
      (record) => record.operation === "create",
    ).length,
    approvedByReview: records.filter(
      (record) => record.outcome === "approved",
    ).length,
    keptAsDraft: records.filter(
      (record) => record.outcome === "kept_as_draft",
    ).length,
  };
}

function writeReport(reportPath, report) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) {
    console.log(`
Dry-run:
  node scripts/review-firebase-exercises.js --project=PROJECT_ID

Commit:
  node scripts/review-firebase-exercises.js --commit --project=PROJECT_ID \\
    --confirm-project=PROJECT_ID

The script normalizes legacy FitTrack-authored exercises, keeps exercises with
unresolved content licensing as inactive drafts, verifies all published
program references, writes a reversible report, and uses Firestore update-time
preconditions.
`);
    return;
  }
  if (!options.project) throw new Error("--project is required.");
  if (options.commit && options.confirmedProject !== options.project) {
    throw new Error("--confirm-project must exactly match --project.");
  }

  const [exercises, programVersions] = await Promise.all([
    loadCollection(options.project, "exercises"),
    loadCollection(options.project, "programVersions"),
  ]);
  const reviewedAt = new Date().toISOString();
  const plan = buildReviewPlan({
    exercises,
    programVersions,
    sourceById: sourceExerciseMap(options.sourceCache),
    authoredById: authoredExerciseMap(options.authoredInput),
    reviewedAt,
  });
  const report = {
    schemaVersion: 1,
    generatedAt: reviewedAt,
    project: options.project,
    reviewer: REVIEWER,
    policy: {
      runtimeSource: "firebase_only",
      publishFitTrackAuthoredLegacy: true,
      quarantineExerciseDbContentWithoutDocumentedLicense: true,
      preserveHiddenDuplicates: true,
      requireAllProgramReferences: true,
    },
    summary: {
      firestoreExerciseCountBefore: exercises.length,
      firestoreProgramVersionCount: programVersions.length,
      referencedExerciseIdCount: plan.referencedIds.length,
      ...summarize(plan.projected, plan.records),
      committed: false,
      verified: false,
    },
    referencedExerciseIds: plan.referencedIds,
    records: plan.records,
  };
  writeReport(options.report, report);
  console.log(JSON.stringify(report.summary, null, 2));
  if (!options.commit) {
    console.log(`Dry-run only. Report: ${options.report}`);
    return report;
  }

  await commitReviewPlan(options.project, plan.records);
  const verifiedExercises = await loadCollection(options.project, "exercises");
  const verifiedById = new Map(
    verifiedExercises.map((document) => [document.id, document.data]),
  );
  const verificationFailures = plan.records.filter((record) => {
    const stored = verifiedById.get(record.id);
    return (
      !stored ||
      Object.entries(record.patch).some(
        ([key, value]) => !valuesEqual(stored[key], value),
      )
    );
  });
  if (verificationFailures.length > 0) {
    throw new Error(
      `Failed to verify: ${verificationFailures.map((item) => item.id).join(", ")}.`,
    );
  }
  report.summary.committed = true;
  report.summary.verified = true;
  report.summary.firestoreExerciseCountAfter = verifiedExercises.length;
  writeReport(options.report, report);
  console.log(`Updated and verified ${plan.records.length} exercise document(s).`);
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
  buildReviewPlan,
  difficultyLabel,
  equipmentLabel,
  muscleLabel,
  normalizeAuthoredExercise,
  normalizeLegacyExercise,
  parseArguments,
  suggestedReps,
  validatePublishedExercise,
};
