const fs = require("node:fs");
const path = require("node:path");
const {
  createDocuments,
  findExistingDocuments,
  restEnabled,
} = require("./firestore-rest");

const DEFAULT_INPUT = path.resolve(
  __dirname,
  "../../assets/data/program_catalog_reviewed.json",
);

function parseArguments(argv) {
  const valueOf = (name) => {
    const prefix = `--${name}=`;
    return argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
  };
  return {
    help: argv.includes("--help") || argv.includes("-h"),
    commit: argv.includes("--commit"),
    input: path.resolve(valueOf("input") ?? DEFAULT_INPUT),
    project: valueOf("project")?.trim(),
    confirmedProject: valueOf("confirm-project")?.trim(),
  };
}

function loadCatalog(inputPath) {
  const decoded = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  if (!Array.isArray(decoded.programs) || !Array.isArray(decoded.programVersions)) {
    throw new Error("Input must contain programs and programVersions lists.");
  }
  return decoded;
}

function validateCatalog(catalog) {
  const errors = [];
  const programIds = new Set();
  const versionIds = new Set();
  const routeVersionPattern = /^[A-Z]{2}-(?:NAM|NU)-(?:MOI|DATAP)-(?:NHA|GYM)-[234]D-v1$/;
  for (const program of catalog.programs) {
    if (!program.id || !program.title || !program.description) {
      errors.push(`program_identity_missing:${program.id ?? "unknown"}`);
    }
    if (program.status !== "published") {
      errors.push(`program_not_published:${program.id}`);
    }
    if (programIds.has(program.id)) errors.push(`program_duplicate:${program.id}`);
    programIds.add(program.id);
    const variants = program.frequencyVariants;
    for (const frequency of [2, 3, 4]) {
      const versionId = variants?.[String(frequency)];
      if (!routeVersionPattern.test(versionId ?? "")) {
        errors.push(`frequency_variant_invalid:${program.id}:${frequency}`);
      }
    }
  }
  for (const version of catalog.programVersions) {
    if (!routeVersionPattern.test(version.id ?? "") || version.version !== "1.0.0") {
      errors.push(`version_identity_invalid:${version.id ?? "unknown"}`);
    }
    if (!programIds.has(version.programId)) {
      errors.push(`program_missing:${version.programId}`);
    }
    if (version.status !== "published" || !version.guidedConfirmationAvailable) {
      errors.push(`version_not_publishable:${version.id}`);
    }
    if (!Array.isArray(version.sourceRefs) || version.sourceRefs.length === 0) {
      errors.push(`version_sources_missing:${version.id}`);
    }
    if (!Array.isArray(version.weeks) || version.weeks.length === 0) {
      errors.push(`version_content_missing:${version.id}`);
    }
    if (versionIds.has(version.id)) errors.push(`version_duplicate:${version.id}`);
    versionIds.add(version.id);
  }
  if (!versionIds.has(catalog.defaultProgramVersionId)) {
    errors.push("default_version_missing");
  }
  if (!Array.isArray(catalog.referencedExerciseIds)) {
    errors.push("referenced_exercises_missing");
  }
  if (errors.length > 0) throw new Error(errors.join("\n"));
  console.log(
    `Validated ${catalog.programs.length} program(s) and ` +
      `${catalog.programVersions.length} immutable version(s).`,
  );
}

async function publish(catalog, options) {
  if (!options.project) throw new Error("--project is required with --commit.");
  if (options.confirmedProject !== options.project) {
    throw new Error("--confirm-project must exactly match --project.");
  }
  if (restEnabled()) {
    const existingVersions = await findExistingDocuments(
      options.project,
      "programVersions",
      catalog.programVersions.map((version) => version.id),
    );
    if (existingVersions.length > 0) {
      throw new Error(
        `Refusing to overwrite immutable versions: ${existingVersions.join(", ")}`,
      );
    }
    const existingExercises = await findExistingDocuments(
      options.project,
      "exercises",
      catalog.referencedExerciseIds.filter((id) => id.startsWith("fedb_")),
    );
    const requiredExercises = catalog.referencedExerciseIds.filter((id) =>
      id.startsWith("fedb_"),
    );
    const missingExercises = requiredExercises.filter(
      (id) => !existingExercises.includes(id),
    );
    // A REST GET cannot distinguish a draft from a missing ID in this release
    // tool without downloading every field; the exercise publisher's commit
    // already enforces the published/active payload before this step.
    if (missingExercises.length > 0) {
      throw new Error(
        `Publish exercises first; unavailable IDs: ${missingExercises.join(", ")}`,
      );
    }
    const existingPrograms = await findExistingDocuments(
      options.project,
      "programs",
      catalog.programs.map((program) => program.id),
    );
    const programRecords = catalog.programs
      .filter((program) => !existingPrograms.includes(program.id))
      .map((program) => ({ id: program.id, data: program }));
    await createDocuments(options.project, "programs", programRecords);
    await createDocuments(
      options.project,
      "programVersions",
      catalog.programVersions.map((version) => ({ id: version.id, data: version })),
    );
    console.log(
      `Published ${programRecords.length} new program(s) and ` +
        `${catalog.programVersions.length} version(s) to ${options.project}.`,
    );
    return;
  }
  const { applicationDefault, initializeApp } = require("firebase-admin/app");
  const { getFirestore } = require("firebase-admin/firestore");
  initializeApp({ credential: applicationDefault(), projectId: options.project });
  const firestore = getFirestore();

  const versionRefs = catalog.programVersions.map((version) =>
    firestore.collection("programVersions").doc(version.id),
  );
  const existingVersions = (await firestore.getAll(...versionRefs)).filter(
    (snapshot) => snapshot.exists,
  );
  if (existingVersions.length > 0) {
    throw new Error(
      `Refusing to overwrite immutable versions: ${existingVersions
        .map((item) => item.id)
        .join(", ")}`,
    );
  }

  const referencedFedbIds = catalog.referencedExerciseIds.filter((id) =>
    id.startsWith("fedb_"),
  );
  const exerciseRefs = referencedFedbIds.map((id) =>
    firestore.collection("exercises").doc(id),
  );
  const exerciseSnapshots = await firestore.getAll(...exerciseRefs);
  const unavailable = exerciseSnapshots.filter(
    (snapshot) =>
      !snapshot.exists ||
      snapshot.data().isActive !== true ||
      snapshot.data().catalogStatus !== "published",
  );
  if (unavailable.length > 0) {
    throw new Error(
      `Publish exercises first; unavailable IDs: ${unavailable
        .map((item) => item.id)
        .join(", ")}`,
    );
  }

  const programRefs = catalog.programs.map((program) =>
    firestore.collection("programs").doc(program.id),
  );
  const programSnapshots = await firestore.getAll(...programRefs);
  const batch = firestore.batch();
  let createdPrograms = 0;
  for (let index = 0; index < catalog.programs.length; index += 1) {
    if (programSnapshots[index].exists) continue;
    batch.create(programRefs[index], catalog.programs[index]);
    createdPrograms += 1;
  }
  for (let index = 0; index < catalog.programVersions.length; index += 1) {
    batch.create(versionRefs[index], catalog.programVersions[index]);
  }
  await batch.commit();
  console.log(
    `Published ${createdPrograms} new program(s) and ` +
      `${catalog.programVersions.length} version(s) to ${options.project}.`,
  );
}

function printHelp() {
  console.log(`
Dry-run (default):
  node scripts/publish-program-catalog.js --input=PATH

Commit new immutable versions:
  node scripts/publish-program-catalog.js --commit --input=PATH \\
    --project=PROJECT_ID --confirm-project=PROJECT_ID

Existing stable program documents are retained. Existing program versions are
never overwritten, and every referenced Free Exercise DB record must already
be published.
`);
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) return printHelp();
  const catalog = loadCatalog(options.input);
  validateCatalog(catalog);
  if (!options.commit) {
    console.log("Dry-run only. Add --commit and project confirmation to publish.");
    return;
  }
  await publish(catalog, options);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { loadCatalog, parseArguments, validateCatalog };
