const assert = require("node:assert/strict");
const test = require("node:test");

const { parseArguments, selectForRelease, validateExercise } = require(
  "../scripts/publish-exercises",
);

const reviewedExercise = {
  id: "fedb_push_up",
  name: "Chống đẩy",
  englishName: "Push-Up",
  muscleGroup: "Ngực",
  difficulty: "beginner",
  equipment: "bodyweight",
  location: "home_or_gym",
  instructions: ["Giữ thân người thẳng.", "Hạ và đẩy người có kiểm soát."],
  commonMistakes: ["Võng lưng."],
  suggestedSets: 3,
  suggestedReps: 10,
  imageUrl: "https://example.test/push-up.jpg",
  isActive: true,
  sourceProvider: "free_exercise_db",
  sourceExerciseId: "push_up",
  sourceUrl: "https://github.com/yuhonas/free-exercise-db",
  license: "Unlicense",
  reviewedAt: "2026-07-28T10:00:00Z",
  reviewedBy: "reviewer@example.test",
  catalogStatus: "published",
};

test("reviewed published exercise passes validation", () => {
  assert.deepEqual(validateExercise(reviewedExercise), []);
});

test("staging exercise cannot be published by changing isActive alone", () => {
  const errors = validateExercise({
    ...reviewedExercise,
    catalogStatus: "draft",
    commonMistakes: [],
    reviewedAt: null,
    reviewedBy: null,
  });
  assert.ok(errors.includes("catalog_status_not_published"));
  assert.ok(errors.includes("common_mistakes_missing"));
  assert.ok(errors.includes("reviewed_at_invalid"));
});

test("explicit IDs and exact project confirmation are parsed", () => {
  const options = parseArguments([
    "--commit",
    "--ids=fedb_push_up,fedb_squat,fedb_push_up",
    "--project=fittrack-test",
    "--confirm-project=fittrack-test",
  ]);
  assert.equal(options.commit, true);
  assert.deepEqual(options.ids, ["fedb_push_up", "fedb_squat"]);
  assert.equal(options.project, options.confirmedProject);
});

test("selection refuses implicit all-record publication", () => {
  assert.throws(
    () => selectForRelease({ exercises: [reviewedExercise] }, []),
    /Select explicit IDs/,
  );
});
