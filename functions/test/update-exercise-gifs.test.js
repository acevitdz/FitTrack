const assert = require("node:assert/strict");
const test = require("node:test");

const {
  buildContentFields,
  canonicalName,
  contentFieldsAreCurrent,
  decodeFirestoreDocument,
  loadContentReplacements,
  matchExercises,
  nameSimilarity,
  parseArguments,
  translatedVietnameseName,
} = require("../scripts/update-exercise-gifs");

test("canonicalName handles case, punctuation, and common joined spellings", () => {
  assert.equal(canonicalName("Pushups"), canonicalName("push-up"));
  assert.equal(canonicalName("Pull-Ups"), canonicalName("pullups"));
  assert.equal(canonicalName("Clean & Jerk"), canonicalName("clean and jerk"));
});

test("nameSimilarity ranks close exercise variants above unrelated names", () => {
  assert.ok(
    nameSimilarity("Dumbbell Lunges", "dumbbell walking lunge") >
      nameSimilarity("Dumbbell Lunges", "barbell bench press"),
  );
});

test("translatedVietnameseName preserves exercise and equipment meaning", () => {
  assert.equal(
    translatedVietnameseName("Đẩy ngực tạ đơn ghế nghiêng"),
    "bench press dumbbell incline bench",
  );
  assert.equal(
    translatedVietnameseName("Chèo tạ đòn nắm ngược"),
    "row barbell reverse grip",
  );
});

test("decodeFirestoreDocument converts values needed by the migration", () => {
  const decoded = decodeFirestoreDocument({
    name: "projects/demo/databases/(default)/documents/exercises/push_up",
    updateTime: "2026-07-30T01:02:03Z",
    fields: {
      englishName: { stringValue: "Push-Up" },
      isActive: { booleanValue: true },
      ownerId: { nullValue: "NULL_VALUE" },
      secondaryMuscles: {
        arrayValue: { values: [{ stringValue: "triceps" }] },
      },
    },
  });
  assert.equal(decoded.id, "push_up");
  assert.equal(decoded.data.englishName, "Push-Up");
  assert.equal(decoded.data.ownerId, null);
  assert.deepEqual(decoded.data.secondaryMuscles, ["triceps"]);
});

test("matchExercises accepts only unique exact canonical names", () => {
  const firestore = [
    {
      id: "push_up",
      name: "documents/exercises/push_up",
      updateTime: "2026-07-30T01:02:03Z",
      data: {
        name: "Chống đẩy",
        englishName: "Pushups",
        imageUrl: "https://example.test/old.jpg",
      },
    },
    {
      id: "row",
      name: "documents/exercises/row",
      updateTime: "2026-07-30T01:02:03Z",
      data: { name: "Kéo tạ", englishName: "Row" },
    },
    {
      id: "bird_dog",
      name: "documents/exercises/bird_dog",
      updateTime: "2026-07-30T01:02:03Z",
      data: { name: "Bird Dog" },
    },
    {
      id: "barbell_row",
      name: "documents/exercises/barbell_row",
      updateTime: "2026-07-30T01:02:03Z",
      data: { name: "Kéo tạ", englishName: "Bent Over Barbell Rows" },
    },
    {
      id: "vietnamese_lunge",
      name: "documents/exercises/vietnamese_lunge",
      updateTime: "2026-07-30T01:02:03Z",
      data: { name: "Bước tấn tạ đơn" },
    },
  ];
  const source = [
    {
      exerciseId: "gif_push_up",
      name: "push-up",
      gifUrl: "https://static.exercisedb.dev/media/push.gif",
    },
    {
      exerciseId: "row_a",
      name: "row",
      gifUrl: "https://static.exercisedb.dev/media/row-a.gif",
    },
    {
      exerciseId: "row_b",
      name: "row",
      gifUrl: "https://static.exercisedb.dev/media/row-b.gif",
    },
    {
      exerciseId: "bird_dog",
      name: "bird dog",
      gifUrl: "https://static.exercisedb.dev/media/bird-dog.gif",
    },
    {
      exerciseId: "barbell_row",
      name: "barbell bent over row",
      gifUrl: "https://static.exercisedb.dev/media/barbell-row.gif",
    },
    {
      exerciseId: "dumbbell_lunge",
      name: "dumbbell lunge",
      gifUrl: "https://static.exercisedb.dev/media/dumbbell-lunge.gif",
    },
  ];
  const result = matchExercises(firestore, source, {
    vietnamese_lunge: {
      exerciseDbId: "dumbbell_lunge",
      reason: "Reviewed movement match",
    },
  });
  assert.equal(result.matched.length, 4);
  assert.equal(result.matched[0].firestoreId, "push_up");
  assert.equal(result.matched[1].matchedNameSource, "ascii_name");
  assert.equal(result.matched[2].matchStrategy, "token_signature");
  assert.equal(result.matched[3].matchStrategy, "reviewed_near_alias");
  assert.equal(result.ambiguous.length, 1);
});

test("reviewed aliases take precedence over duplicate canonical names", () => {
  const result = matchExercises(
    [
      {
        id: "machine_chest_press",
        name: "documents/exercises/machine_chest_press",
        updateTime: "2026-07-30T01:02:03Z",
        data: { englishName: "lever chest press" },
      },
    ],
    [
      {
        exerciseId: "preferred",
        name: "lever chest press",
        gifUrl: "https://static.exercisedb.dev/media/preferred.gif",
      },
      {
        exerciseId: "duplicate",
        name: "lever chest press",
        gifUrl: "https://static.exercisedb.dev/media/duplicate.gif",
      },
    ],
    {
      machine_chest_press: {
        exerciseDbId: "preferred",
        reason: "Reviewed machine variant",
      },
    },
  );
  assert.equal(result.ambiguous.length, 0);
  assert.equal(result.matched[0].exerciseDbId, "preferred");
  assert.equal(result.matched[0].matchStrategy, "reviewed_near_alias");
});

test("parseArguments requires explicit commit confirmation later", () => {
  const options = parseArguments([
    "--commit",
    "--include-near",
    "--replace-unmatched",
    "--project=fittrack-test",
    "--bucket=fittrack-media.example",
    "--confirm-project=fittrack-test",
    "--ids=push_up,push_up,squat",
  ]);
  assert.equal(options.commit, true);
  assert.equal(options.includeNear, true);
  assert.equal(options.replaceUnmatched, true);
  assert.equal(options.project, options.confirmedProject);
  assert.equal(options.bucket, "fittrack-media.example");
  assert.deepEqual(options.ids, ["push_up", "squat"]);
});

test("content replacement builds fields for legacy and modern schemas", () => {
  const candidate = {
    exerciseId: "replacement",
    name: "band reverse fly",
    bodyParts: ["shoulders"],
    targetMuscles: ["delts"],
    secondaryMuscles: ["upper back", "trapezius"],
    equipments: ["band"],
    instructions: ["Step:1 Attach the band.", "Step:2 Open your arms."],
  };
  const replacement = {
    name: "Ép vai sau với dây kháng lực",
    instructions: ["Cố định dây.", "Mở hai tay sang bên."],
    commonMistakes: ["Nhún vai."],
    quickTip: "Ép hai bả vai.",
  };
  const legacy = buildContentFields(
    { data: { primaryMuscle: "nguc", equipment: ["day_khang_luc"] } },
    candidate,
    replacement,
  );
  assert.equal(legacy.primaryMuscle, "vai_giua");
  assert.deepEqual(legacy.equipment, ["day_khang_luc"]);
  assert.deepEqual(legacy.secondaryMuscles, ["lung_tren", "vai_tren"]);

  const modern = buildContentFields(
    { data: { muscleGroup: "Ngực", equipment: "Dây kháng lực" } },
    candidate,
    replacement,
  );
  assert.equal(modern.muscleGroup, "Vai");
  assert.equal(modern.equipment, "Dây kháng lực");
  assert.deepEqual(modern.secondaryMuscles, ["Lưng trên", "Cơ thang"]);
  assert.equal(contentFieldsAreCurrent({ data: modern }, modern), true);
});

test("reviewed content replacement file contains forty complete records", () => {
  const replacements = loadContentReplacements(
    require("node:path").resolve(
      __dirname,
      "../data/exercise-gif-content-replacements.json",
    ),
  );
  assert.equal(Object.keys(replacements).length, 40);
});

test("content replacement remains authoritative after the localized rename", () => {
  const candidate = {
    exerciseId: "bear_crawl",
    name: "bear crawl",
    gifUrl: "https://static.exercisedb.dev/media/bear.gif",
    equipments: ["body weight"],
    bodyParts: ["cardio"],
    targetMuscles: ["cardiovascular system"],
    secondaryMuscles: ["core"],
    instructions: ["Step:1 Start on all fours.", "Step:2 Crawl forward."],
  };
  const replacement = {
    exerciseDbId: "bear_crawl",
    name: "Bò gấu",
    instructions: ["Vào tư thế bốn điểm.", "Bò về trước."],
    commonMistakes: ["Nâng hông quá cao."],
    quickTip: "Giữ lưng phẳng.",
  };
  const document = {
    id: "bird-dog",
    name: "documents/exercises/bird-dog",
    updateTime: "2026-07-30T01:02:03Z",
    data: {
      name: "Bò gấu",
      englishName: "bear crawl",
      equipment: ["khong_dung_cu"],
      primaryMuscle: "toan_than",
      imageUrl: candidate.gifUrl,
    },
  };
  const result = matchExercises(
    [document],
    [candidate],
    {},
    { "bird-dog": replacement },
  );
  assert.equal(result.matched.length, 1);
  assert.equal(result.matched[0].matchStrategy, "content_replacement");
  assert.equal(result.matched[0].contentFields.name, "Bò gấu");
});
