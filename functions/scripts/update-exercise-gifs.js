const fs = require("node:fs");
const path = require("node:path");
const {
  CACHE_CONTROL,
  storageBucketForProject,
  storeExerciseMediaBatch,
} = require("./exercise-media-storage");

const FIRESTORE_API_ROOT = "https://firestore.googleapis.com/v1";
const EXERCISE_DB_API =
  "https://oss.exercisedb.dev/api/v1/exercises";
const DEFAULT_REPORT = path.resolve(
  __dirname,
  "../../docs/exercise-gif-migration-report.json",
);
const DEFAULT_CACHE = path.resolve(
  __dirname,
  "../../build/exercisedb-v1-oss-cache.json",
);
const DEFAULT_ALIASES = path.resolve(
  __dirname,
  "../data/exercise-gif-near-matches.json",
);
const DEFAULT_CONTENT_REPLACEMENTS = path.resolve(
  __dirname,
  "../data/exercise-gif-content-replacements.json",
);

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
    includeNear: argv.includes("--include-near"),
    replaceUnmatched: argv.includes("--replace-unmatched"),
    project: valueOf("project")?.trim(),
    bucket: valueOf("bucket")?.trim(),
    confirmedProject: valueOf("confirm-project")?.trim(),
    report: path.resolve(valueOf("report") ?? DEFAULT_REPORT),
    cache: path.resolve(valueOf("cache") ?? DEFAULT_CACHE),
    aliases: path.resolve(valueOf("aliases") ?? DEFAULT_ALIASES),
    replacements: path.resolve(
      valueOf("replacements") ?? DEFAULT_CONTENT_REPLACEMENTS,
    ),
    ids: [...new Set(ids)],
  };
}

function canonicalName(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\bpush\s*ups?\b/g, "push up")
    .replace(/\bpull\s*ups?\b/g, "pull up")
    .replace(/\bsit\s*ups?\b/g, "sit up");
}

function comparisonTokens(value) {
  return canonicalName(value)
    .split(" ")
    .filter(Boolean)
    .map((token) => {
      if (token.endsWith("ies") && token.length > 4) {
        return `${token.slice(0, -3)}y`;
      }
      if (
        token.endsWith("s") &&
        token.length > 3 &&
        !["press", "cross"].includes(token)
      ) {
        return token.slice(0, -1);
      }
      return token;
    });
}

function tokenSignature(value) {
  return comparisonTokens(value).sort().join(" ");
}

function levenshteinDistance(left, right) {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    const current = [leftIndex];
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      current[rightIndex] = Math.min(
        current[rightIndex - 1] + 1,
        previous[rightIndex] + 1,
        previous[rightIndex - 1] +
          (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1),
      );
    }
    previous.splice(0, previous.length, ...current);
  }
  return previous[right.length];
}

function nameSimilarity(left, right) {
  const leftName = canonicalName(left);
  const rightName = canonicalName(right);
  if (!leftName || !rightName) return 0;
  const leftTokens = comparisonTokens(left);
  const rightTokens = comparisonTokens(right);
  const rightRemaining = [...rightTokens];
  let intersection = 0;
  for (const token of leftTokens) {
    const index = rightRemaining.indexOf(token);
    if (index >= 0) {
      intersection += 1;
      rightRemaining.splice(index, 1);
    }
  }
  const dice = (2 * intersection) / (leftTokens.length + rightTokens.length);
  const edit =
    1 -
    levenshteinDistance(leftName, rightName) /
      Math.max(leftName.length, rightName.length);
  const containment =
    leftName.includes(rightName) || rightName.includes(leftName) ? 0.1 : 0;
  return Math.min(1, dice * 0.65 + edit * 0.35 + containment);
}

function resolveMatchName(document) {
  const englishName = document.data.englishName;
  if (typeof englishName === "string" && englishName.trim()) {
    return { value: englishName.trim(), source: "englishName" };
  }
  const localizedName = document.data.name;
  if (typeof localizedName !== "string" || !localizedName.trim()) return null;
  if (/^[\x20-\x7e]+$/.test(localizedName.trim())) {
    return { value: localizedName.trim(), source: "ascii_name" };
  }
  const parenthetical = [...localizedName.matchAll(/\(([^)]+)\)/g)]
    .map((match) => match[1].trim())
    .find((value) => /^[\x20-\x7e]+$/.test(value) && /[a-z]/i.test(value));
  return parenthetical
    ? { value: parenthetical, source: "parenthetical_english_name" }
    : null;
}

function translatedVietnameseName(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  let translated = value.toLowerCase();
  const replacements = [
    ["tạ đòn", " barbell "],
    ["tạ đơn", " dumbbell "],
    ["tạ ấm", " kettlebell "],
    ["thanh ez", " ez barbell "],
    ["dây kháng lực", " resistance band "],
    ["máy kéo xô", " cable "],
    ["máy cáp", " cable "],
    ["không dụng cụ", " bodyweight "],
    ["không tạ", " bodyweight "],
    ["ghế dốc xuống", " decline bench "],
    ["ghế nghiêng", " incline bench "],
    ["ghế phẳng", " flat bench "],
    ["bước lên bục", " step up "],
    ["bước tấn", " lunge "],
    ["đi bộ", " walking "],
    ["kiểu curtsy", " curtsy "],
    ["chèo", " row "],
    ["chống đẩy", " push up "],
    ["cuốn", " curl "],
    ["đá chân sau", " glute kickback "],
    ["đẩy đùi kiểu hack squat", " hack squat "],
    ["đẩy đùi", " leg press "],
    ["đẩy ngực", " bench press "],
    ["đẩy vai", " shoulder press "],
    ["đẩy tạ sau đầu", " overhead triceps extension "],
    ["duỗi chân", " leg extension "],
    ["duỗi tay sau", " triceps extension "],
    ["ép ngực", " chest fly "],
    ["gập bụng chéo", " bicycle crunch "],
    ["gập bụng chữ v", " v up "],
    ["gập bụng", " crunch "],
    ["gập gối", " leg curl "],
    ["kéo cáp cao hình chữ y", " cable y raise "],
    ["kéo cáp lưng xô", " lat pulldown "],
    ["kéo cáp mặt", " face pull "],
    ["kéo cáp ngồi", " seated cable row "],
    ["kéo tạ dây thừng giữa hai chân", " cable pull through "],
    ["kéo tạ đòn thẳng đứng", " barbell upright row "],
    ["kéo xà", " pull up "],
    ["nâng chân sang ngang", " side leg raise "],
    ["nâng chân", " leg raise "],
    ["nâng gối", " knee raise "],
    ["nâng hông", " glute bridge "],
    ["nâng lưng duỗi", " hyperextension "],
    ["nâng tạ", " raise "],
    ["nhảy dây", " jump rope "],
    ["nhón gót", " calf raise "],
    ["nhúng người", " dip "],
    ["xoay người nga", " russian twist "],
    ["xoay vai ngoài", " external shoulder rotation "],
    ["một chân", " single leg "],
    ["một tay", " one arm "],
    ["hai tay", " two arm "],
    ["luân phiên", " alternating "],
    ["nắm ngược", " reverse grip "],
    ["nắm rộng", " wide grip "],
    ["tay rộng", " wide grip "],
    ["tay hẹp", " close grip "],
    ["chân cao", " decline "],
    ["cúi người", " bent over "],
    ["sau vai", " rear delt "],
    ["trước mặt", " front "],
    ["sang ngang", " lateral "],
    ["ngồi", " seated "],
    ["đứng", " standing "],
    ["nằm", " lying "],
    ["úp mặt", " face down "],
    ["trên tường", " wall "],
  ];
  for (const [source, target] of replacements) {
    translated = translated.replaceAll(source, target);
  }
  translated = translated
    .replaceAll("đ", "d")
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(
      /\b(bang|tren|voi|kieu|tu the|cho|tai|sau gay|hai ben)\b/g,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
  if (!translated || !/[a-z]/.test(translated)) return null;
  return translated;
}

function resolveFuzzyName(document) {
  const direct = resolveMatchName(document);
  if (direct) return direct;
  const translated = translatedVietnameseName(document.data.name);
  return translated
    ? { value: translated, source: "translated_vietnamese_name" }
    : null;
}

function decodeFirestoreValue(value) {
  if (!value || typeof value !== "object") return undefined;
  if ("nullValue" in value) return null;
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("timestampValue" in value) return value.timestampValue;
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
    createTime: document.createTime,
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
  throw new Error(`Unsupported Firestore value type: ${typeof value}`);
}

async function requestJson(url, options = {}, attempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    let retryDelay;
    try {
      const response = await fetch(url, options);
      const body = await response.text();
      let decoded;
      try {
        decoded = body ? JSON.parse(body) : null;
      } catch (_) {
        const preview = body.replace(/\s+/g, " ").slice(0, 120);
        if (response.ok) {
          throw new Error(
            `${response.status} invalid JSON from ${url}: ${preview}`,
          );
        }
        decoded = { error: { message: preview } };
      }
      if (response.ok) return decoded;
      const detail = decoded?.error?.message ?? response.statusText;
      const error = new Error(`${response.status}: ${detail}`);
      if (response.status !== 429 && response.status < 500) throw error;
      lastError = error;
      const retryAfter = Number(response.headers.get("retry-after"));
      retryDelay = Number.isFinite(retryAfter)
        ? retryAfter * 1000
        : response.status === 429
          ? 10000
          : undefined;
    } catch (error) {
      lastError = error;
    }
    if (attempt < attempts) {
      await new Promise((resolve) =>
        setTimeout(
          resolve,
          retryDelay ?? Math.min(1000 * 2 ** (attempt - 1), 10000),
        ),
      );
    }
  }
  throw lastError;
}

function firestoreEndpoint(project, suffix = "") {
  return `${FIRESTORE_API_ROOT}/projects/${encodeURIComponent(
    project,
  )}/databases/(default)/documents/${suffix}`;
}

function firebaseHeaders() {
  const token = process.env.FIREBASE_CLI_ACCESS_TOKEN?.trim();
  if (!token) {
    throw new Error("FIREBASE_CLI_ACCESS_TOKEN is required.");
  }
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function loadFirestoreExercises(project) {
  const documents = [];
  let pageToken;
  do {
    const url = new URL(firestoreEndpoint(project, "exercises"));
    url.searchParams.set("pageSize", "300");
    url.searchParams.set("showMissing", "false");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const response = await requestJson(url, { headers: firebaseHeaders() });
    documents.push(...(response.documents ?? []).map(decodeFirestoreDocument));
    pageToken = response.nextPageToken;
  } while (pageToken);
  return documents;
}

async function loadExerciseDb(cachePath) {
  let exercises = [];
  const cursors = new Set();
  let after;
  let expectedTotal;
  if (fs.existsSync(cachePath)) {
    const cached = JSON.parse(fs.readFileSync(cachePath, "utf8"));
    if (Array.isArray(cached.exercises)) {
      exercises = cached.exercises;
      expectedTotal = cached.total;
      after = cached.nextCursor;
      if (
        cached.completed === true &&
        Number.isInteger(expectedTotal) &&
        exercises.length === expectedTotal
      ) {
        return exercises;
      }
    }
  }
  do {
    const url = new URL(EXERCISE_DB_API);
    url.searchParams.set("limit", "25");
    if (after) url.searchParams.set("after", after);
    const response = await requestJson(url, {}, 10);
    if (response?.success !== true || !Array.isArray(response.data)) {
      throw new Error("ExerciseDB returned an invalid response.");
    }
    expectedTotal ??= response.meta?.total;
    exercises.push(...response.data);
    const hasNextPage = response.meta?.hasNextPage === true;
    const nextCursor = hasNextPage ? response.meta?.nextCursor : null;
    if (hasNextPage && (!nextCursor || cursors.has(nextCursor))) {
      throw new Error("ExerciseDB pagination cursor did not advance.");
    }
    if (nextCursor) cursors.add(nextCursor);
    fs.mkdirSync(path.dirname(cachePath), { recursive: true });
    fs.writeFileSync(
      cachePath,
      `${JSON.stringify(
        {
          updatedAt: new Date().toISOString(),
          total: expectedTotal,
          nextCursor,
          completed: !hasNextPage,
          exercises,
        },
        null,
        2,
      )}\n`,
      "utf8",
    );
    if (!hasNextPage) break;
    after = nextCursor;
    await new Promise((resolve) => setTimeout(resolve, 2200));
  } while (true);

  if (Number.isInteger(expectedTotal) && exercises.length !== expectedTotal) {
    throw new Error(
      `ExerciseDB returned ${exercises.length}/${expectedTotal} exercises.`,
    );
  }
  return exercises;
}

function loadAliases(aliasPath) {
  if (!fs.existsSync(aliasPath)) {
    throw new Error(`Near-match alias file not found: ${aliasPath}`);
  }
  const decoded = JSON.parse(fs.readFileSync(aliasPath, "utf8"));
  const matches = decoded.matches ?? decoded;
  if (!matches || typeof matches !== "object" || Array.isArray(matches)) {
    throw new Error("Near-match alias file must contain a matches object.");
  }
  return matches;
}

function loadContentReplacements(replacementPath) {
  if (!fs.existsSync(replacementPath)) {
    throw new Error(`Content replacement file not found: ${replacementPath}`);
  }
  const decoded = JSON.parse(fs.readFileSync(replacementPath, "utf8"));
  const replacements = decoded.replacements ?? decoded;
  if (
    !replacements ||
    typeof replacements !== "object" ||
    Array.isArray(replacements)
  ) {
    throw new Error(
      "Content replacement file must contain a replacements object.",
    );
  }
  for (const [firestoreId, replacement] of Object.entries(replacements)) {
    if (
      typeof replacement?.exerciseDbId !== "string" ||
      !replacement.exerciseDbId.trim()
    ) {
      throw new Error(`${firestoreId}: exerciseDbId is required.`);
    }
    if (typeof replacement.name !== "string" || !replacement.name.trim()) {
      throw new Error(`${firestoreId}: localized name is required.`);
    }
    if (
      !Array.isArray(replacement.instructions) ||
      replacement.instructions.length < 2 ||
      replacement.instructions.some(
        (instruction) =>
          typeof instruction !== "string" || !instruction.trim(),
      )
    ) {
      throw new Error(
        `${firestoreId}: at least two localized instructions are required.`,
      );
    }
    if (
      !Array.isArray(replacement.commonMistakes) ||
      replacement.commonMistakes.length < 1
    ) {
      throw new Error(`${firestoreId}: commonMistakes are required.`);
    }
    if (typeof replacement.quickTip !== "string" || !replacement.quickTip.trim()) {
      throw new Error(`${firestoreId}: quickTip is required.`);
    }
  }
  return replacements;
}

function localizedEquipment(equipment) {
  const labels = {
    band: "Dây kháng lực",
    barbell: "Đòn tạ",
    "body weight": "Không dụng cụ",
    cable: "Máy cáp",
    dumbbell: "Tạ đơn",
    kettlebell: "Tạ ấm",
    "leverage machine": "Máy tập",
    "resistance band": "Dây kháng lực",
    "stability ball": "Bóng tập",
    "stepmill machine": "Máy tập bậc thang",
    weighted: "Tạ",
  };
  return labels[equipment] ?? equipment;
}

function legacyEquipmentCode(equipment) {
  const codes = {
    band: "day_khang_luc",
    barbell: "ta_doi",
    "body weight": "khong_dung_cu",
    cable: "may_keo_xo",
    dumbbell: "ta_don",
    kettlebell: "ta_am",
    "leverage machine": "may_tap",
    "resistance band": "day_khang_luc",
    "stability ball": "bong_tap",
    "stepmill machine": "may_tap",
    weighted: "ta_doi",
  };
  return codes[equipment] ?? canonicalName(equipment).replaceAll(" ", "_");
}

function localizedMuscle(muscle) {
  const labels = {
    abductors: "Cơ dạng hông",
    abs: "Bụng",
    biceps: "Tay trước",
    calves: "Bắp chân",
    "cardiovascular system": "Tim mạch",
    core: "Cơ trung tâm",
    deltoids: "Vai",
    delts: "Vai",
    forearms: "Cẳng tay",
    glutes: "Mông",
    hamstrings: "Đùi sau",
    "hip flexors": "Cơ gấp hông",
    "levator scapulae": "Cơ nâng vai",
    "lower back": "Lưng dưới",
    obliques: "Cơ liên sườn",
    pectorals: "Ngực",
    quads: "Đùi trước",
    quadriceps: "Đùi trước",
    rhomboids: "Cơ trám",
    "rotator cuff": "Chóp xoay",
    "serratus anterior": "Cơ răng trước",
    shoulders: "Vai",
    "sternocleidomastoid": "Cơ ức đòn chũm",
    trapezius: "Cơ thang",
    traps: "Cơ thang",
    triceps: "Tay sau",
    "upper back": "Lưng trên",
  };
  return labels[muscle] ?? muscle;
}

function legacyMuscleCode(muscle) {
  const codes = {
    abductors: "mong",
    abs: "bung",
    biceps: "tay_truoc",
    calves: "bap_chan",
    "cardiovascular system": "toan_than",
    core: "bung",
    deltoids: "vai_giua",
    delts: "vai_giua",
    forearms: "cang_tay",
    glutes: "mong",
    hamstrings: "dui_sau",
    "hip flexors": "hong",
    "levator scapulae": "vai_tren",
    "lower back": "lung_duoi",
    obliques: "bung",
    pectorals: "nguc",
    quads: "dui_truoc",
    quadriceps: "dui_truoc",
    rhomboids: "lung_tren",
    "rotator cuff": "vai_sau",
    "serratus anterior": "nguc",
    shoulders: "vai",
    "sternocleidomastoid": "co",
    trapezius: "vai_tren",
    traps: "vai_tren",
    triceps: "tay_sau",
    "upper back": "lung_tren",
  };
  return codes[muscle] ?? canonicalName(muscle).replaceAll(" ", "_");
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function buildContentFields(document, candidate, replacement) {
  const equipments = replacement.equipments ?? candidate.equipments ?? [];
  const targetMuscles =
    replacement.targetMuscles ?? candidate.targetMuscles ?? [];
  const secondaryMuscles =
    replacement.secondaryMuscles ?? candidate.secondaryMuscles ?? [];
  const legacySchema = "primaryMuscle" in document.data;
  const fields = {
    name: replacement.name.trim(),
    englishName: candidate.name,
    instructions: replacement.instructions.map((item) => item.trim()),
    commonMistakes: replacement.commonMistakes.map((item) => item.trim()),
    quickTip: replacement.quickTip.trim(),
    description:
      replacement.description?.trim() ??
      `${replacement.name.trim()} sử dụng hướng dẫn và GIF minh họa từ ExerciseDB.`,
    equipment: Array.isArray(document.data.equipment)
      ? unique(equipments.map(legacyEquipmentCode))
      : equipments.map(localizedEquipment).join(", "),
    bodyParts: replacement.bodyParts ?? candidate.bodyParts ?? [],
    targetMuscles,
    equipments,
    sourceInstructions: candidate.instructions ?? [],
    contentSourceProvider: "exercisedb_v1_oss",
    contentSourceExerciseId: candidate.exerciseId,
    contentSourceUrl: EXERCISE_DB_API,
  };
  if (legacySchema) {
    fields.primaryMuscle = legacyMuscleCode(targetMuscles[0] ?? "");
    fields.secondaryMuscles = unique(
      secondaryMuscles.map(legacyMuscleCode),
    ).filter((muscle) => muscle !== fields.primaryMuscle);
  } else {
    fields.muscleGroup = localizedMuscle(targetMuscles[0] ?? "");
    fields.secondaryMuscles = unique(secondaryMuscles.map(localizedMuscle));
  }
  return fields;
}

function valuesEqual(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function contentFieldsAreCurrent(document, fields) {
  return Object.entries(fields).every(([key, value]) =>
    valuesEqual(document.data[key], value),
  );
}

function matchExercises(
  firestoreExercises,
  exerciseDbExercises,
  nearAliases = {},
  contentReplacements = {},
) {
  const byName = new Map();
  const byTokenSignature = new Map();
  const byExerciseDbId = new Map();
  for (const exercise of exerciseDbExercises) {
    byExerciseDbId.set(exercise.exerciseId, exercise);
    const key = canonicalName(exercise.name);
    if (!key) continue;
    const candidates = byName.get(key) ?? [];
    candidates.push(exercise);
    byName.set(key, candidates);
    const signature = tokenSignature(exercise.name);
    const tokenCandidates = byTokenSignature.get(signature) ?? [];
    tokenCandidates.push(exercise);
    byTokenSignature.set(signature, tokenCandidates);
  }

  const matched = [];
  const unmatched = [];
  const ambiguous = [];
  for (const document of firestoreExercises) {
    const englishName = document.data.englishName;
    const matchName = resolveMatchName(document);
    const fuzzyName = resolveFuzzyName(document);
    const nearAlias = nearAliases[document.id];
    const contentReplacement = contentReplacements[document.id];
    const key = canonicalName(matchName?.value);
    let candidates;
    let matchStrategy;
    if (contentReplacement) {
      const replacementCandidate = byExerciseDbId.get(
        contentReplacement.exerciseDbId,
      );
      candidates = replacementCandidate ? [replacementCandidate] : [];
      matchStrategy = "content_replacement";
    } else {
      const aliasExerciseId =
        typeof nearAlias === "string" ? nearAlias : nearAlias?.exerciseDbId;
      const aliasCandidate = aliasExerciseId
        ? byExerciseDbId.get(aliasExerciseId)
        : undefined;
      if (aliasCandidate) {
        candidates = [aliasCandidate];
        matchStrategy = "reviewed_near_alias";
      } else {
        candidates = byName.get(key) ?? [];
        matchStrategy = "canonical_name";
        if (candidates.length === 0 && matchName) {
          candidates =
            byTokenSignature.get(tokenSignature(matchName.value)) ?? [];
          matchStrategy = "token_signature";
        }
      }
    }
    const summary = {
      firestoreId: document.id,
      firestoreName: document.data.name ?? null,
      englishName: englishName ?? null,
      matchedName: matchName?.value ?? null,
      matchedNameSource: matchName?.source ?? null,
      fuzzyName: fuzzyName?.value ?? null,
      fuzzyNameSource: fuzzyName?.source ?? null,
      matchStrategy,
      reviewedNearAlias: nearAlias ?? null,
      contentReplacement: contentReplacement ?? null,
      sourceProvider: document.data.sourceProvider ?? null,
      sourceExerciseId: document.data.sourceExerciseId ?? null,
      muscleGroup: document.data.muscleGroup ?? null,
      equipment: document.data.equipment ?? null,
      equipments: document.data.equipments ?? null,
      bodyParts: document.data.bodyParts ?? null,
      targetMuscles: document.data.targetMuscles ?? null,
      primaryMuscle: document.data.primaryMuscle ?? null,
      secondaryMuscles: document.data.secondaryMuscles ?? null,
      fieldNames: Object.keys(document.data).sort(),
      currentImageUrl: document.data.imageUrl ?? null,
    };
    if (candidates.length === 0) {
      const suggestions =
        fuzzyName
          ? exerciseDbExercises
              .map((candidate) => ({
                exerciseId: candidate.exerciseId,
                name: candidate.name,
                equipments: candidate.equipments ?? [],
                bodyParts: candidate.bodyParts ?? [],
                gifUrl: candidate.gifUrl,
                score: Number(
                  nameSimilarity(fuzzyName.value, candidate.name).toFixed(3),
                ),
              }))
              .filter((candidate) => candidate.score >= 0.4)
              .sort((left, right) => right.score - left.score)
              .slice(0, 5)
          : [];
      unmatched.push({ ...summary, suggestions });
      continue;
    }
    if (candidates.length > 1) {
      ambiguous.push({
        ...summary,
        candidates: candidates.map((candidate) => ({
          exerciseId: candidate.exerciseId,
          name: candidate.name,
          equipments: candidate.equipments,
          gifUrl: candidate.gifUrl,
        })),
      });
      continue;
    }
    const candidate = candidates[0];
    if (
      typeof candidate.gifUrl !== "string" ||
      !candidate.gifUrl.startsWith("https://") ||
      !candidate.gifUrl.toLowerCase().endsWith(".gif")
    ) {
      unmatched.push({ ...summary, reason: "gif_url_invalid" });
      continue;
    }
    const contentFields =
      matchStrategy === "content_replacement"
        ? buildContentFields(document, candidate, contentReplacement)
        : null;
    const imageIsCurrent =
      document.data.imageSourceExerciseId === candidate.exerciseId &&
      document.data.imageMediaType === "image/webp" &&
      document.data.imageCacheControl === CACHE_CONTROL &&
      Number.isInteger(document.data.imageWidth) &&
      document.data.imageWidth > 0 &&
      document.data.imageWidth <= 720 &&
      Number.isInteger(document.data.imageHeight) &&
      document.data.imageHeight > 0 &&
      document.data.imageHeight <= 720 &&
      Number.isInteger(document.data.imageFrameCount) &&
      document.data.imageFrameCount > 1 &&
      typeof document.data.imageStoragePath === "string" &&
      document.data.imageStoragePath.startsWith(
        `exercise-templates/${document.id}/`,
      ) &&
      typeof document.data.imageUrl === "string" &&
      document.data.imageUrl.startsWith(
        "https://firebasestorage.googleapis.com/",
      );
    const contentIsCurrent =
      contentFields == null || contentFieldsAreCurrent(document, contentFields);
    matched.push({
      ...summary,
      firestoreDocumentName: document.name,
      firestoreUpdateTime: document.updateTime,
      exerciseDbId: candidate.exerciseId,
      exerciseDbName: candidate.name,
      equipments: candidate.equipments ?? [],
      bodyParts: candidate.bodyParts ?? [],
      targetMuscles: candidate.targetMuscles ?? [],
      exerciseDbSecondaryMuscles: candidate.secondaryMuscles ?? [],
      exerciseDbInstructions: candidate.instructions ?? [],
      gifUrl: candidate.gifUrl,
      contentFields,
      status:
        imageIsCurrent && contentIsCurrent ? "already_current" : "update",
    });
  }
  return { matched, unmatched, ambiguous };
}

function expectedFieldsForMatch(match, migratedAt) {
  if (!match.storedMedia) {
    throw new Error(`${match.firestoreId}: Storage media is required.`);
  }
  const fields = {
    imageUrl: match.storedMedia.downloadUrl,
    imageSourceProvider: "exercisedb_v1_oss",
    imageSourceExerciseId: match.exerciseDbId,
    imageSourceUrl: EXERCISE_DB_API,
    imageSourceOriginalUrl: match.gifUrl,
    imageStoragePath: match.storedMedia.storagePath,
    imageMediaType: match.storedMedia.contentType,
    imageCacheControl: match.storedMedia.cacheControl,
    imageWidth: match.storedMedia.width,
    imageHeight: match.storedMedia.height,
    imageFrameCount: match.storedMedia.frameCount,
    imageBytes: match.storedMedia.size,
    imageContentHash: match.storedMedia.contentHash,
    imageUpdatedAt: migratedAt,
  };
  if (match.contentFields) {
    Object.assign(fields, match.contentFields, {
      contentUpdatedAt: migratedAt,
    });
    if (match.fieldNames.includes("reviewedAt")) {
      fields.reviewedAt = migratedAt;
    }
    if (match.fieldNames.includes("reviewedBy")) {
      fields.reviewedBy = "codex_exercisedb_content_sync";
    }
    if (match.fieldNames.includes("reviewNotes")) {
      fields.reviewNotes =
        `Nội dung và WebP đã đồng bộ với ExerciseDB ${match.exerciseDbId}.`;
    }
  }
  return fields;
}

async function commitMatches(project, matches, migratedAt) {
  if (matches.length === 0) return;
  const writes = matches.map((match) => {
    const fields = expectedFieldsForMatch(match, migratedAt);
    return {
      update: {
        name: match.firestoreDocumentName,
        fields: Object.fromEntries(
          Object.entries(fields).map(([key, value]) => [
            key,
            firestoreValue(value),
          ]),
        ),
      },
      updateMask: { fieldPaths: Object.keys(fields) },
      currentDocument: { updateTime: match.firestoreUpdateTime },
    };
  });
  await requestJson(
    firestoreEndpoint(project, ":commit"),
    {
      method: "POST",
      headers: firebaseHeaders(),
      body: JSON.stringify({ writes }),
    },
  );
}

async function validateGifMedia(matches) {
  const validated = [];
  for (let index = 0; index < matches.length; index += 6) {
    const batch = matches.slice(index, index + 6);
    const results = await Promise.all(
      batch.map(async (match) => {
        try {
          const response = await fetch(match.gifUrl, { method: "HEAD" });
          const contentType = response.headers.get("content-type") ?? "";
          return {
            ...match,
            mediaCheck: {
              ok: response.ok && contentType.toLowerCase().includes("image/gif"),
              status: response.status,
              contentType,
              contentLength: response.headers.get("content-length"),
            },
          };
        } catch (error) {
          return {
            ...match,
            mediaCheck: {
              ok: false,
              error: error.message,
            },
          };
        }
      }),
    );
    validated.push(...results);
  }
  return validated;
}

function writeReport(reportPath, report) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

function printHelp() {
  console.log(`
Dry-run:
  node scripts/update-exercise-gifs.js --project=PROJECT_ID

Include manually reviewed near matches:
  node scripts/update-exercise-gifs.js --include-near --project=PROJECT_ID

Replace reviewed unmatched exercises and synchronize their content:
  node scripts/update-exercise-gifs.js --include-near --replace-unmatched \
    --project=PROJECT_ID

Update every unique exact-name match:
  node scripts/update-exercise-gifs.js --commit --project=PROJECT_ID \\
    --confirm-project=PROJECT_ID

The commit converts each reviewed GIF to an animated WebP no wider than
720 px, stores it under exercise-templates/{exerciseId}/ with one-year
immutable caching, then writes the versioned Firebase download URL to
Firestore. Override the default bucket with --bucket=BUCKET.

Optionally limit updates:
  --ids=firebase_exercise_id_1,firebase_exercise_id_2

Authentication is read from FIREBASE_CLI_ACCESS_TOKEN. Normal matches update
only image/provenance fields. Reviewed content replacements also update their
localized exercise metadata. Every write uses the document updateTime as a
precondition.
`);
}

async function main(argv = process.argv.slice(2)) {
  const options = parseArguments(argv);
  if (options.help) return printHelp();
  if (!options.project) throw new Error("--project is required.");
  if (options.commit && options.confirmedProject !== options.project) {
    throw new Error("--confirm-project must exactly match --project.");
  }
  if (options.replaceUnmatched && !options.includeNear) {
    throw new Error("--replace-unmatched requires --include-near.");
  }

  const [firestoreExercises, exerciseDbExercises] = await Promise.all([
    loadFirestoreExercises(options.project),
    loadExerciseDb(options.cache),
  ]);
  const selectedIds = new Set(options.ids);
  const nearAliases = options.includeNear ? loadAliases(options.aliases) : {};
  const loadedContentReplacements = options.replaceUnmatched
    ? loadContentReplacements(options.replacements)
    : {};
  const contentReplacements =
    selectedIds.size === 0
      ? loadedContentReplacements
      : Object.fromEntries(
          Object.entries(loadedContentReplacements).filter(([id]) =>
            selectedIds.has(id),
          ),
        );
  const publicExercises = firestoreExercises.filter(
    (document) =>
      document.data.ownerId == null &&
      document.data.isActive !== false &&
      document.data.catalogStatus !== "draft",
  );
  const result = matchExercises(
    publicExercises,
    exerciseDbExercises,
    nearAliases,
    contentReplacements,
  );
  const replacementIds = new Set(Object.keys(contentReplacements));
  const unresolvedReplacementIds = [...replacementIds].filter(
    (id) =>
      !result.matched.some(
        (match) =>
          match.firestoreId === id &&
          match.matchStrategy === "content_replacement",
      ),
  );
  if (unresolvedReplacementIds.length > 0) {
    throw new Error(
      `Content replacements are not uniquely matched: ${unresolvedReplacementIds.join(", ")}`,
    );
  }
  const selectedMatches = result.matched.filter(
    (match) =>
      match.status === "update" &&
      (selectedIds.size === 0 || selectedIds.has(match.firestoreId)),
  );
  const unknownIds = [...selectedIds].filter(
    (id) => !result.matched.some((match) => match.firestoreId === id),
  );
  if (unknownIds.length > 0) {
    throw new Error(`IDs are not uniquely matched: ${unknownIds.join(", ")}`);
  }
  const selectedWithMediaChecks = await validateGifMedia(selectedMatches);
  const selected = selectedWithMediaChecks.filter(
    (match) => match.mediaCheck.ok,
  );
  const invalidMedia = selectedWithMediaChecks.filter(
    (match) => !match.mediaCheck.ok,
  );

  const migratedAt = new Date().toISOString();
  const report = {
    generatedAt: migratedAt,
    project: options.project,
    source: {
      provider: "ExerciseDB V1 OSS",
      apiUrl: EXERCISE_DB_API,
      exerciseCount: exerciseDbExercises.length,
    },
    storage: {
      bucket: storageBucketForProject(options.project, options.bucket),
      contentType: "image/webp",
      cacheControl: CACHE_CONTROL,
      maximumWidth: 720,
      targetMaximumBytes: 3 * 1024 * 1024,
    },
    summary: {
      firestoreExerciseCount: firestoreExercises.length,
      eligiblePublicExerciseCount: publicExercises.length,
      uniqueMatches: result.matched.length,
      reviewedNearMatches: result.matched.filter(
        (match) => match.matchStrategy === "reviewed_near_alias",
      ).length,
      contentReplacements: result.matched.filter(
        (match) => match.matchStrategy === "content_replacement",
      ).length,
      alreadyCurrent: result.matched.filter(
        (match) => match.status === "already_current",
      ).length,
      matchedForUpdate: selectedMatches.length,
      selectedForUpdate: selected.length,
      mediaInvalid: invalidMedia.length,
      unmatched: result.unmatched.length,
      ambiguous: result.ambiguous.length,
      committed: false,
      verified: 0,
    },
    selected,
    invalidMedia,
    unmatched: result.unmatched,
    ambiguous: result.ambiguous,
  };
  writeReport(options.report, report);

  console.log(
    `Firestore: ${firestoreExercises.length}; eligible: ${publicExercises.length}; ` +
      `ExerciseDB: ${exerciseDbExercises.length}.`,
  );
  console.log(
    `Unique matches: ${result.matched.length}; selected: ${selected.length}; ` +
      `content replacements: ${report.summary.contentReplacements}; ` +
      `media invalid: ${invalidMedia.length}; unmatched: ${result.unmatched.length}; ` +
      `ambiguous: ${result.ambiguous.length}.`,
  );
  if (!options.commit) {
    console.log(`Dry-run only. Report: ${options.report}`);
    return report;
  }

  const accessToken = process.env.FIREBASE_CLI_ACCESS_TOKEN?.trim();
  if (!accessToken) throw new Error("FIREBASE_CLI_ACCESS_TOKEN is required.");
  const storedMatches = await storeExerciseMediaBatch(selected, {
    accessToken,
    bucket: report.storage.bucket,
  });
  report.selected = storedMatches;
  writeReport(options.report, report);

  await commitMatches(options.project, storedMatches, migratedAt);
  const updatedDocuments = await loadFirestoreExercises(options.project);
  const updatedById = new Map(
    updatedDocuments.map((document) => [document.id, document]),
  );
  const verified = storedMatches.filter(
    (match) => {
      const updated = updatedById.get(match.firestoreId);
      if (!updated) return false;
      return Object.entries(expectedFieldsForMatch(match, migratedAt)).every(
        ([key, value]) => valuesEqual(updated.data[key], value),
      );
    },
  ).length;
  if (verified !== storedMatches.length) {
    throw new Error(
      `Verified ${verified}/${storedMatches.length} updated WebP/content records.`,
    );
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
  buildContentFields,
  canonicalName,
  contentFieldsAreCurrent,
  decodeFirestoreDocument,
  loadContentReplacements,
  matchExercises,
  nameSimilarity,
  parseArguments,
  translatedVietnameseName,
};
