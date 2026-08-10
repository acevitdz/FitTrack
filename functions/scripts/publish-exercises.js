const fs = require("node:fs");
const path = require("node:path");
const {
  createDocuments,
  findExistingDocuments,
  restEnabled,
} = require("./firestore-rest");

const DEFAULT_INPUT = path.resolve(
  __dirname,
  "../../assets/data/free_exercise_db_reviewed.json",
);
const MAX_DOCUMENTS_PER_RELEASE = 400;

function parseArguments(argv) {
  const valueOf = (name) => {
    const prefix = `--${name}=`;
    return argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
  };
  const ids = (valueOf("ids") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return {
    help: argv.includes("--help") || argv.includes("-h"),
    commit: argv.includes("--commit"),
    input: path.resolve(valueOf("input") ?? DEFAULT_INPUT),
    ids: [...new Set(ids)],
    project: valueOf("project")?.trim(),
    confirmedProject: valueOf("confirm-project")?.trim(),
  };
}

function loadCatalog(inputPath) {
  const decoded = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const exercises = Array.isArray(decoded) ? decoded : decoded.exercises;
  if (!Array.isArray(exercises)) {
    throw new Error("Input must be a JSON list or contain an exercises list.");
  }
  return {
    metadata: Array.isArray(decoded) ? {} : decoded,
    exercises,
  };
}

function validateExercise(exercise) {
  const errors = [];
  const requiredText = [
    "id",
    "name",
    "englishName",
    "muscleGroup",
    "difficulty",
    "equipment",
    "location",
    "sourceProvider",
    "sourceExerciseId",
    "sourceUrl",
    "license",
    "reviewedAt",
    "reviewedBy",
  ];
  for (const field of requiredText) {
    if (typeof exercise[field] !== "string" || exercise[field].trim() === "") {
      errors.push(`${field}_missing`);
    }
  }
  if (!exercise.id?.startsWith("fedb_")) errors.push("id_prefix_invalid");
  if (exercise.sourceProvider !== "free_exercise_db") {
    errors.push("source_provider_invalid");
  }
  if (exercise.catalogStatus !== "published") {
    errors.push("catalog_status_not_published");
  }
  if (exercise.isActive !== true) errors.push("exercise_not_active");
  if (!Array.isArray(exercise.instructions) || exercise.instructions.length < 2) {
    errors.push("instructions_incomplete");
  }
  if (!Array.isArray(exercise.commonMistakes) || exercise.commonMistakes.length < 1) {
    errors.push("common_mistakes_missing");
  }
  if (!Number.isInteger(exercise.suggestedSets) || exercise.suggestedSets < 1) {
    errors.push("suggested_sets_invalid");
  }
  if (!Number.isInteger(exercise.suggestedReps) || exercise.suggestedReps < 1) {
    errors.push("suggested_reps_invalid");
  }
  if (Number.isNaN(Date.parse(exercise.reviewedAt ?? ""))) {
    errors.push("reviewed_at_invalid");
  }
  for (const field of ["sourceUrl", "imageUrl"]) {
    const value = exercise[field];
    if (value != null && value !== "") {
      try {
        if (new URL(value).protocol !== "https:") errors.push(`${field}_not_https`);
      } catch (_) {
        errors.push(`${field}_invalid`);
      }
    }
  }
  return errors;
}

function selectForRelease(catalog, ids) {
  if (ids.length === 0) {
    throw new Error("Select explicit IDs with --ids=fedb_id_1,fedb_id_2.");
  }
  if (ids.length > MAX_DOCUMENTS_PER_RELEASE) {
    throw new Error(`A release may contain at most ${MAX_DOCUMENTS_PER_RELEASE} documents.`);
  }
  const byId = new Map(catalog.exercises.map((exercise) => [exercise.id, exercise]));
  const missing = ids.filter((id) => !byId.has(id));
  if (missing.length > 0) throw new Error(`Unknown exercise IDs: ${missing.join(", ")}`);
  return ids.map((id) => byId.get(id));
}

function printValidation(exercises) {
  const failures = [];
  for (const exercise of exercises) {
    const errors = validateExercise(exercise);
    if (errors.length > 0) failures.push({ id: exercise.id, errors });
  }
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error(`${failure.id}: ${failure.errors.join(", ")}`);
    }
    throw new Error(`${failures.length} selected exercise(s) failed publication checks.`);
  }
  console.log(`Validated ${exercises.length} reviewed exercise(s).`);
}

async function publish(exercises, options, metadata) {
  if (!options.project) throw new Error("--project is required with --commit.");
  if (options.confirmedProject !== options.project) {
    throw new Error("--confirm-project must exactly match --project.");
  }
  if (restEnabled()) {
    const existing = await findExistingDocuments(
      options.project,
      "exercises",
      exercises.map((exercise) => exercise.id),
    );
    if (existing.length > 0) {
      throw new Error(
        `Refusing to overwrite existing documents: ${existing.join(", ")}`,
      );
    }
    const publishedAt = new Date().toISOString();
    await createDocuments(
      options.project,
      "exercises",
      exercises.map((exercise) => ({
        id: exercise.id,
        data: {
          ...exercise,
          sourceSnapshotImportedAt:
            metadata.sourceImportedAt ?? metadata.importedAt ?? null,
          publishedBy: exercise.reviewedBy,
          publishedAt,
          updatedAt: publishedAt,
        },
      })),
    );
    console.log(
      `Published ${exercises.length} exercise(s) to ${options.project}.`,
    );
    return;
  }
  const { applicationDefault, initializeApp } = require("firebase-admin/app");
  const { FieldValue, getFirestore } = require("firebase-admin/firestore");
  initializeApp({ credential: applicationDefault(), projectId: options.project });
  const references = exercises.map((exercise) =>
    firestore.collection("exercises").doc(exercise.id),
  );
  const existing = (await firestore.getAll(...references)).filter(
    (snapshot) => snapshot.exists,
  );
  if (existing.length > 0) {
    throw new Error(
      `Refusing to overwrite existing documents: ${existing.map((item) => item.id).join(", ")}`,
    );
  }

  const batch = firestore.batch();
  for (let index = 0; index < exercises.length; index += 1) {
    const exercise = exercises[index];
    batch.create(references[index], {
      ...exercise,
      sourceSnapshotImportedAt: metadata.importedAt ?? null,
      publishedBy: exercise.reviewedBy,
      publishedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  }
  await batch.commit();
  console.log(`Published ${exercises.length} exercise(s) to ${options.project}.`);
}

function printHelp() {
  console.log(`
Dry-run (default):
  node scripts/publish-exercises.js --input=PATH --ids=fedb_id_1,fedb_id_2

Commit new documents:
  node scripts/publish-exercises.js --commit --input=PATH --ids=IDS \\
    --project=PROJECT_ID --confirm-project=PROJECT_ID

The command never overwrites an existing Firestore exercise document.
`);
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) return printHelp();
  const catalog = loadCatalog(options.input);
  const selected = selectForRelease(catalog, options.ids);
  printValidation(selected);
  if (!options.commit) {
    console.log("Dry-run only. Add --commit and project confirmation to publish.");
    return;
  }
  await publish(selected, options, catalog.metadata);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = {
  loadCatalog,
  parseArguments,
  selectForRelease,
  validateExercise,
};
