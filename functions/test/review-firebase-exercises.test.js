const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildReviewPlan,
  normalizeLegacyExercise,
  validatePublishedExercise,
} = require("../scripts/review-firebase-exercises");

const reviewedAt = "2026-07-31T10:00:00.000Z";

function publishedExercise(id) {
  return {
    id,
    name: "Bài đã duyệt",
    englishName: "Reviewed Exercise",
    muscleGroup: "Ngực",
    difficulty: "Cơ bản",
    equipment: "Không dụng cụ",
    location: "Tại nhà",
    instructions: ["Bước một.", "Bước hai."],
    commonMistakes: ["Lỗi thường gặp."],
    suggestedSets: 3,
    suggestedReps: 10,
    isActive: true,
    sourceProvider: "free_exercise_db",
    sourceExerciseId: id,
    license: "Unlicense",
    reviewedAt,
    reviewedBy: "reviewer",
    catalogStatus: "published",
  };
}

function legacyDocument(id, overrides = {}) {
  return {
    id,
    name: `documents/exercises/${id}`,
    updateTime: "2026-07-31T09:00:00.000Z",
    data: {
      name: "Bài legacy",
      difficulty: "beginner",
      equipment: ["khong_dung_cu"],
      primaryMuscle: "nguc",
      secondaryMuscles: ["tay_sau"],
      instructions: ["Bước một.", "Bước hai.", "Bước ba.", "Bước bốn."],
      commonMistakes: ["Lỗi một.", "Lỗi hai."],
      imageSourceExerciseId: `${id}-source`,
      isActive: true,
      ...overrides,
    },
  };
}

function source(id, overrides = {}) {
  return {
    exerciseId: `${id}-source`,
    name: "source exercise",
    equipments: ["body weight"],
    ...overrides,
  };
}

function authored(id) {
  return {
    id,
    name: id === "squat" ? "Squat không tạ" : "Deadlift với đòn tạ",
    englishName: id === "squat" ? "Bodyweight Squat" : "Barbell Deadlift",
    muscleGroup: id === "squat" ? "Đùi trước" : "Đùi sau",
    difficulty: id === "squat" ? "Cơ bản" : "Trung bình",
    equipment: id === "squat" ? "Không dụng cụ" : "Đòn tạ",
    location: id === "squat" ? "Tại nhà" : "Phòng tập",
    instructions: ["Bước một.", "Bước hai."],
    commonMistakes: ["Lỗi thường gặp."],
    suggestedSets: 3,
    suggestedReps: id === "squat" ? 10 : 6,
    sourceProvider: "fittrack_authored",
    sourceExerciseId: id,
    license: "fittrack-authored",
    catalogStatus: "published",
  };
}

test("normalizes FitTrack-authored legacy content into the app schema", () => {
  const document = legacyDocument("bird-dog");
  const normalized = normalizeLegacyExercise(
    document,
    source("bird-dog"),
    reviewedAt,
  );

  assert.equal(normalized.id, "bird-dog");
  assert.equal(normalized.englishName, "source exercise");
  assert.equal(normalized.muscleGroup, "Ngực");
  assert.equal(normalized.difficulty, "Cơ bản");
  assert.equal(normalized.equipment, "Không dụng cụ");
  assert.equal(normalized.location, "Tại nhà");
  assert.equal(normalized.catalogStatus, "published");
  assert.equal(normalized.sourceProvider, "fittrack_authored");
  assert.deepEqual(validatePublishedExercise(normalized), []);
});

test("keeps imported ExerciseDB content inactive until license review", () => {
  const document = legacyDocument("imported", {
    contentSourceProvider: "exercisedb_v1_oss",
    contentSourceExerciseId: "imported-source",
    contentSourceUrl: "https://oss.exercisedb.dev/api/v1/exercises",
  });
  const normalized = normalizeLegacyExercise(
    document,
    source("imported"),
    reviewedAt,
  );

  assert.equal(normalized.catalogStatus, "draft");
  assert.equal(normalized.isActive, false);
  assert.equal(normalized.license, null);
  assert.equal(normalized.reviewStatus, "requires_source_license_review");
});

test("builds a guarded plan and verifies every program exercise reference", () => {
  const exercises = [
    {
      id: "reviewed",
      name: "documents/exercises/reviewed",
      updateTime: "2026-07-31T09:00:00.000Z",
      data: publishedExercise("reviewed"),
    },
    legacyDocument("legacy"),
    legacyDocument("squat", {
      contentSourceProvider: "exercisedb_v1_oss",
      contentSourceExerciseId: "squat-source",
    }),
    legacyDocument("imported", {
      contentSourceProvider: "exercisedb_v1_oss",
      contentSourceExerciseId: "imported-source",
    }),
  ];
  const programVersions = [
    {
      id: "program-v1",
      data: {
        weeks: [
          {
            sessions: [
              {
                blocks: [
                  {
                    prescriptions: [
                      { exerciseId: "reviewed" },
                      { exerciseId: "legacy" },
                      { exerciseId: "squat" },
                      { exerciseId: "deadlift" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    },
  ];
  const sourceById = new Map([
    ["legacy-source", source("legacy")],
    ["squat-source", source("squat")],
    ["imported-source", source("imported")],
  ]);
  const authoredById = new Map([
    ["squat", authored("squat")],
    ["deadlift", authored("deadlift")],
  ]);

  const plan = buildReviewPlan({
    exercises,
    programVersions,
    sourceById,
    authoredById,
    reviewedAt,
  });

  assert.equal(plan.records.length, 4);
  assert.equal(
    plan.records.find((record) => record.id === "legacy").outcome,
    "approved",
  );
  assert.equal(
    plan.records.find((record) => record.id === "imported").outcome,
    "kept_as_draft",
  );
  assert.equal(
    plan.records.find((record) => record.id === "squat").operation,
    "update",
  );
  assert.equal(
    plan.records.find((record) => record.id === "deadlift").operation,
    "create",
  );
  assert.equal(plan.projected.get("deadlift").catalogStatus, "published");
});

test("rejects a plan when a program reference is missing", () => {
  assert.throws(
    () =>
      buildReviewPlan({
        exercises: [],
        programVersions: [
          {
            id: "program-v1",
            data: { prescription: { exerciseId: "missing" } },
          },
        ],
        sourceById: new Map(),
        authoredById: new Map(),
        reviewedAt,
      }),
    /Program references are not publishable: missing/,
  );
});
