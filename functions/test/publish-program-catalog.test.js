const assert = require("node:assert/strict");
const test = require("node:test");

const {
  parseArguments,
  validateCatalog,
} = require("../scripts/publish-program-catalog");

function validCatalog() {
  return {
    defaultProgramVersionId: "GM-NAM-MOI-NHA-2D-v1",
    referencedExerciseIds: ["fedb_Pushups"],
    programs: [
      {
        id: "GM-NAM-MOI-NHA",
        title: "GM-NAM-MOI-NHA — Nam · Mới bắt đầu · Tại nhà",
        description: "Demo route",
        status: "published",
        frequencyVariants: {
          "2": "GM-NAM-MOI-NHA-2D-v1",
          "3": "GM-NAM-MOI-NHA-3D-v1",
          "4": "GM-NAM-MOI-NHA-4D-v1",
        },
      },
    ],
    programVersions: [
      {
        id: "GM-NAM-MOI-NHA-2D-v1",
        programId: "GM-NAM-MOI-NHA",
        version: "1.0.0",
        status: "published",
        guidedConfirmationAvailable: true,
        sourceRefs: [{ id: "source", url: "https://example.test" }],
        weeks: [{ id: "week_1" }],
      },
    ],
  };
}

test("reviewed route catalog passes validation", () => {
  assert.doesNotThrow(() => validateCatalog(validCatalog()));
});

test("publisher refuses mutable v2 identity", () => {
  const catalog = validCatalog();
  catalog.programVersions[0].id = "GM-NAM-MOI-NHA-2D-v2";
  assert.throws(() => validateCatalog(catalog), /version_identity_invalid/);
});

test("commit requires exact project confirmation arguments", () => {
  const options = parseArguments([
    "--commit",
    "--project=fittrack-test",
    "--confirm-project=fittrack-test",
  ]);
  assert.equal(options.commit, true);
  assert.equal(options.project, options.confirmedProject);
});
