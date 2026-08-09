const assert = require("node:assert/strict");
const test = require("node:test");

const {
  analyzeVietnameseContent,
  buildDuplicatePlan,
  collectExerciseReferences,
  containsVietnamese,
  parseArguments,
  visibilityFields,
} = require("../scripts/dedupe-exercises");

function exercise(id, sourceId, data = {}) {
  return {
    id,
    name: `projects/demo/databases/(default)/documents/exercises/${id}`,
    updateTime: "2026-07-31T00:00:00Z",
    data: {
      id,
      name: data.name ?? "Bài tập thử nghiệm",
      instructions: data.instructions ?? ["Giữ lưng thẳng và thở đều."],
      imageSourceExerciseId: sourceId,
      isActive: true,
      catalogStatus: "published",
      ...data,
    },
  };
}

test("Vietnamese detection recognizes localized names and guidance", () => {
  assert.equal(containsVietnamese("Đẩy ngực với tạ đơn"), true);
  assert.equal(containsVietnamese("Dumbbell bench press"), false);
  assert.equal(
    analyzeVietnameseContent({
      name: "Superman",
      instructions: ["Nằm sấp và nâng tay chân khỏi sàn."],
    }).isVietnamese,
    true,
  );
});

test("exercise references are counted recursively", () => {
  const counts = collectExerciseReferences({
    weeks: [
      {
        exerciseId: "push-up",
        alternatives: [{ exerciseId: "row" }, { exerciseId: "push-up" }],
      },
    ],
  });
  assert.equal(counts.get("push-up"), 2);
  assert.equal(counts.get("row"), 1);
});

test("duplicate plan keeps Vietnamese canonical and hides without deactivation", () => {
  const exercises = [
    exercise("vi", "gif-1"),
    exercise("en", "gif-1", {
      name: "Push-up",
      instructions: ["Keep your body straight."],
    }),
  ];
  const versions = [
    { data: { blocks: [{ exerciseId: "en" }, { exerciseId: "vi" }] } },
  ];
  const plan = buildDuplicatePlan(exercises, versions, {
    groups: { "gif-1": { canonicalId: "vi" } },
  });
  assert.equal(plan.summary.duplicateGroupCount, 1);
  assert.equal(plan.summary.hiddenDuplicateCount, 1);
  assert.equal(plan.summary.groupsWithoutVietnamese, 0);
  assert.equal(
    plan.records.find((record) => record.firestoreId === "vi").fields
      .isLibraryVisible,
    true,
  );
  const hidden = plan.records.find((record) => record.firestoreId === "en");
  assert.equal(hidden.fields.isLibraryVisible, false);
  assert.equal(hidden.isActive, true);
  assert.equal(hidden.referenceCount, 1);
});

test("duplicate plan requires Vietnamese localization when none exists", () => {
  const exercises = [
    exercise("first", "gif-1", {
      name: "Push-up",
      instructions: ["Keep your body straight."],
    }),
    exercise("second", "gif-1", {
      name: "Press-up",
      instructions: ["Lower your chest."],
    }),
  ];
  assert.throws(
    () =>
      buildDuplicatePlan(exercises, [], {
        groups: { "gif-1": { canonicalId: "first" } },
      }),
    /has no Vietnamese exercise/,
  );
});

test("localizedContent makes an otherwise English canonical valid", () => {
  const exercises = [
    exercise("first", "gif-1", {
      name: "Push-up",
      instructions: ["Keep your body straight."],
    }),
    exercise("second", "gif-1", {
      name: "Press-up",
      instructions: ["Lower your chest."],
    }),
  ];
  const plan = buildDuplicatePlan(exercises, [], {
    groups: {
      "gif-1": {
        canonicalId: "first",
        localizedContent: {
          name: "Chống đẩy",
          instructions: ["Giữ thân người thẳng và hạ ngực có kiểm soát."],
          commonMistakes: ["Để hông võng xuống."],
        },
      },
    },
  });
  assert.equal(plan.summary.groupsTranslated, 1);
  assert.equal(plan.records[0].fields.name, "Chống đẩy");
});

test("visibility fields preserve canonical identity", () => {
  assert.deepEqual(visibilityFields("a", true), {
    canonicalExerciseId: "a",
    isDuplicate: false,
    isLibraryVisible: true,
    duplicateReason: null,
  });
  assert.deepEqual(visibilityFields("a", false), {
    canonicalExerciseId: "a",
    isDuplicate: true,
    isLibraryVisible: false,
    duplicateReason: "same_exercisedb_id",
  });
});

test("commit still requires exact project confirmation", () => {
  const options = parseArguments([
    "--project=fittrack-test",
    "--commit",
    "--confirm-project=fittrack-test",
  ]);
  assert.equal(options.commit, true);
  assert.equal(options.project, options.confirmedProject);
});
