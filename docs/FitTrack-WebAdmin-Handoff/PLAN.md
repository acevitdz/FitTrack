# FitTrack Web Admin — Tài liệu bàn giao triển khai

> Đưa cả thư mục `FitTrack-WebAdmin-Handoff/` (file này + `prototype.html`) vào project Next.js mới, rồi mở Claude Code tại đó và trỏ nó đọc file này trước khi code.

## 0. Bối cảnh

- Ứng dụng chính: **FitTrack** — app Flutter fitness, dữ liệu lưu trên **Firebase (Firestore + Auth + Cloud Functions)**.
- Cần xây thêm: **web admin** (Next.js) để quản trị viên quản lý nội dung (bài tập, giáo án), người dùng, và các yêu cầu GDPR (xuất/xoá dữ liệu).
- Đã có sẵn: **tài khoản admin Firebase** (đăng nhập bằng tài khoản đó), Firestore rules đã cấm client ghi vào các collection nội dung (xem mục 2) — nghĩa là admin panel **bắt buộc phải ghi qua server (Admin SDK / API routes)**, không thể ghi trực tiếp từ client như app thường.
- Đã có **mockup/prototype đầy đủ** (HTML/CSS/JS thuần, không phải code thật) mô phỏng toàn bộ giao diện admin, đính kèm trong `prototype.html` cùng thư mục này. Prototype cũng được publish tại: `https://claude.ai/code/artifact/d0361439-67d5-4740-9880-2842ede78ac8` (có thể mở trực tiếp trên trình duyệt để xem/click thử).
- **Nguyên tắc quan trọng nhất**: prototype chỉ để tham khảo bố cục, luồng thao tác (UX flow) và bảng màu — KHÔNG copy y nguyên state/logic giả (mock data, `handleAction` dispatcher…) vào code thật. Code thật phải nói chuyện với Firestore/Firebase Admin SDK thật.

## 1. Stack kỹ thuật

- **Next.js** (App Router), TypeScript.
- **Firebase Admin SDK** ở server (API routes / Server Actions) để đọc/ghi Firestore vượt qua rules (service account key).
- **Firebase Auth (client SDK)** chỉ để đăng nhập admin ở client, sau đó gửi ID token lên server để server verify + check custom claim `role: admin`.
- Styling: tự chọn (Tailwind khuyến nghị vì prototype cũng dùng utility-first CSS thuần) — giữ đúng bảng màu ở mục 5.
- Deploy dự kiến: Firebase Hosting (hoặc Vercel nếu tiện hơn — cân nhắc theo hạ tầng đã có).

## 2. Ràng buộc bảo mật bắt buộc (từ `firestore.rules` thật)

Các collection nội dung **cấm client ghi tuyệt đối**, kể cả user đã đăng nhập:

```
match /exercises/{exerciseId} {
  allow read: if signedIn() && isActive==true && catalogStatus=='published';
  allow create, update, delete: if false;
}
match /programs/{programId} { allow write: if false; ... }
match /programVersions/{versionId} { allow write: if false; ... }
match /poseRules/{ruleId} { allow write: if false; ... }
```

- `dataExportRequests` và `accountDeletionRequests`: user chỉ được **create** (trạng thái `requested`) và **read** bản ghi của chính mình; **update/delete đều `if false`** với client. → Admin muốn cập nhật trạng thái xử lý (`processing`, `completed`…) cũng phải qua Admin SDK.
- `users/{userId}`: user tự sửa được profile nhưng **không được tự sửa** các field `role`, `status`, `statusReason`, `statusUpdatedAt`, `lockedAt`, `lockedBy` — đây chính là các field admin panel cần chỉnh (khoá/mở khoá tài khoản, đổi role).

**Kết luận thiết kế**: mọi thao tác ghi (tạo/sửa/xoá bài tập, publish/retire/recall giáo án, khoá tài khoản, xử lý yêu cầu GDPR) đều phải đi qua **API route chạy Admin SDK với service account**, có xác thực bằng cách verify Firebase ID token của admin + kiểm tra custom claim `role == 'admin'`. Không bao giờ để client Firestore SDK ghi trực tiếp các collection này.

## 3. Schema dữ liệu thật (bám sát để không lệch app Flutter)

### 3.1. `exercises/{id}` — nguồn: `lib/models/exercise.dart`

```ts
type Exercise = {
  id: string;                 // vd: "fedb_xxx" nếu import từ nguồn ngoài
  name: string;                // tên tiếng Việt (bắt buộc)
  englishName: string;
  muscleGroup: string;
  difficulty: string;
  equipment: string;
  location: string;
  instructions: string[];      // tối thiểu 2 bước khi publish
  commonMistakes: string[];    // tối thiểu 1 khi publish
  suggestedSets: number;       // integer >= 1
  suggestedReps: number;       // integer >= 1
  description?: string;
  secondaryMuscles?: string[];
  imageUrl?: string | null;    // phải https nếu có
  ownerId?: string | null;     // null = bài tập hệ thống/thư viện chung
  isActive: boolean;           // phải true để hiển thị trong catalog
  isLibraryVisible: boolean;
  sourceProvider: string;      // "fittrack_authored" | "free_exercise_db" | ...
  sourceExerciseId?: string;
  sourceUrl?: string;          // https
  license?: string;
  sourceUpdatedAt?: string;
  reviewedAt?: string;         // ISO datetime — bắt buộc khi publish
  reviewedBy?: string;         // uid/tên admin — bắt buộc khi publish
  catalogStatus: 'draft' | 'published'; // phải 'published' để hiện
  executionMode?: 'repetition' | 'timer';
  cueMode?: 'voice' | 'countdown';
  tempoUp?: number; tempoHold?: number; tempoDown?: number;
};
```

**Quy tắc validate khi publish** (đã có sẵn logic thật trong `functions/scripts/publish-exercises.js` — xem mục 4, nên **tái sử dụng/port lại logic này** trong API route thay vì viết lại từ đầu):
- Các field text bắt buộc không rỗng: id, name, englishName, muscleGroup, difficulty, equipment, location, sourceProvider, sourceExerciseId, sourceUrl, license, reviewedAt, reviewedBy.
- `id` phải bắt đầu bằng `fedb_` (quy ước hiện tại cho nguồn import — nếu admin tự tạo tay thì cần định nghĩa prefix riêng, ví dụ `manual_`).
- `sourceProvider === 'free_exercise_db'` (với bài import) hoặc giá trị hợp lệ khác nếu tự nhập tay.
- `catalogStatus === 'published'`, `isActive === true`.
- `instructions.length >= 2`, `commonMistakes.length >= 1`.
- `suggestedSets`, `suggestedReps` là số nguyên dương.
- `reviewedAt` phải parse được thành Date hợp lệ.
- `sourceUrl`/`imageUrl` nếu có phải là URL `https://`.
- **Không bao giờ ghi đè document đã tồn tại** — nếu ID đã có trong Firestore thì từ chối, phải tạo bản ghi mới hoặc đổi ID.

### 3.2. Program — nguồn: `lib/models/program.dart` (phức tạp hơn prototype đang mô phỏng — đây là cấu trúc THẬT, phải theo đúng)

Cấu trúc phân cấp: **Program** (catalog entry, ổn định) → nhiều **ProgramVersion** (bất biến khi đã publish, mỗi tần suất tập/tuần map tới 1 version qua `frequencyVariants`) → **ProgramWeek[]** → **ProgramSession[]** → **ProgramBlock[]** (warmup/main/accessory/conditioning/cooldown) → **ExercisePrescription[]**.

```ts
type Program = {
  id: string; title: string; description: string;
  status: 'draft'|'published'|'retired'|'recalled';
  createdBy: string; createdAt: string; updatedAt: string;
  frequencyVariants: Record<number, string>; // vd { "3": "versionId_v1", "5": "versionId_v2" }
};

type ProgramVersion = {
  id: string; programId: string; version: string; // bất biến sau khi publish!
  status: 'draft'|'published'|'retired'|'recalled';
  populationKeys: string[];
  audienceTags: ('unisex'|'male'|'female')[];
  goalKeys: string[];            // fat_loss | muscle_gain | general_fitness | strength
  experienceKeys: string[];      // beginner | ...
  equipmentKeys: string[];
  environmentKey: 'home'|'gym';
  cadence: {
    sessionsPerWeek: number; preferredWeekdays: number[]; // ISO weekday, Monday=1
    minimumRestDays: number; supportedSessionsPerWeek: number[];
    weekdayOptions: Record<number, number[]>;
  };
  sourceRefs: { id:string; title:string; publisher:string; url:string; publicationYear?:number; accessedAt?:string; notes?:string }[];
  changelog: string; safetyCopy: string; accessibilityLabel: string;
  guidedConfirmationAvailable: boolean;
  weeks: ProgramWeek[];
  matchingPriority: number;
  createdBy: string; createdAt: string;
  publishedBy?: string; publishedAt?: string;
  retiredBy?: string; retiredAt?: string;
  recalledBy?: string; recalledAt?: string;
};

type ProgramWeek = { id:string; programVersionId:string; weekNumber:number; title:string; sessions: ProgramSession[] };

type ProgramSession = {
  id:string; weekId:string; title:string; order:number;
  estimatedDurationMinutes:number;
  blocks: ProgramBlock[];
  readinessVariants: ReadinessVariant[]; // biến thể khi user chọn "hôm nay mệt/giảm nhẹ/hồi phục"
  minimumSessionsPerWeek:number;
};

type ProgramBlock = {
  id:string; sessionId:string;
  type:'warm_up'|'main'|'accessory'|'conditioning'|'cooldown';
  order:number; prescriptions: ExercisePrescription[];
};

type ExercisePrescription = {
  id:string; exerciseId:string; exerciseName?:string; order:number; sets:number;
  targetType:'repetitions'|'duration_seconds';
  targetRange:{ minimum:number; maximum:number };
  restSeconds:number; transitionAfterExerciseSeconds:number;
  cues:string[]; alternatives:string[]; // alternativeExerciseIds
  prescriptionVersion:string; mediaVersion:string; cueVersion:string;
  poseRuleVersionId?:string; cameraTargetReps?:number; perSide:boolean;
  executionMode?:'repetition'|'timer'; cueMode?:'voice'|'countdown';
  tempoUp?:number; tempoHold?:number; tempoDown?:number;
};

type ReadinessVariant = {
  id:string; sessionId:string; choice:'ready'|'reduce_today'|'recovery';
  title:string; guidance:string; blocks: ProgramBlock[];
  stopWorkout:boolean; safetyMessage?:string;
};
```

**Điểm quan trọng khác với suy nghĩ đơn giản ban đầu ở prototype**:
- Một `Program` không chứa nội dung tập trực tiếp — nó chỉ trỏ tới các `ProgramVersion` theo `frequencyVariants` (map "N buổi/tuần" → version id). Khi admin "sửa" nội dung 1 giáo án đã publish, **không được sửa trực tiếp version cũ** (đã publish = bất biến), mà phải tạo **version mới** rồi publish, sau đó cập nhật `frequencyVariants` của Program trỏ sang version mới; version cũ chuyển `retired`.
- `readinessVariants` (biến thể theo mức độ sẵn sàng — bình thường/giảm nhẹ/nghỉ) hiện **chưa có trong prototype UI** — cần bổ sung khi làm builder giáo án thật, ít nhất là cho phép để trống/mặc định rỗng ở bản đầu, nhưng field phải tồn tại đúng schema.
- `ExercisePrescription` có nhiều field hơn prototype (rest giữa set, rest chuyển bài, cues, alternatives, version tracking cho snapshot lịch sử...) — form builder thật cần đủ các field này hoặc set giá trị mặc định hợp lý, không được bỏ field bắt buộc.

### 3.3. `users/{uid}` (admin quản lý)

Admin được phép sửa các field: `role`, `status`, `statusReason`, `statusUpdatedAt`, `lockedAt`, `lockedBy` (chính là các field mà **user KHÔNG được tự sửa** theo rules) — nghĩa là admin panel chỉ cần cung cấp UI cho đúng các field này (đổi role, khoá/mở khoá + lý do), không đụng vào profile cá nhân khác.

### 3.4. `dataExportRequests/{id}` và `accountDeletionRequests/{id}`

```ts
type GdprRequest = {
  userId: string;
  status: 'requested' | 'processing' | 'completed' | 'rejected' | ...; // admin định nghĩa các state tiếp theo
  schemaVersion: number;
  requestedAt: string; updatedAt: string;
};
```
User chỉ tạo được với `status: 'requested'`; mọi chuyển trạng thái tiếp theo là việc của admin panel (qua Admin SDK).

## 4. Pipeline "Thêm bài tập từ nguồn ngoài" (yêu cầu quan trọng của người dùng)

Đã có sẵn 2 phần thật trong code Flutter, admin panel nên **tái sử dụng ý tưởng/logic**, không viết lại từ đầu:

1. **`tool/import_free_exercise_db.dart`** — script Dart tải dữ liệu từ `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json`, chuẩn hoá về đúng field của `Exercise`, gán `id = fedb_<sourceId>`, `isActive:false`, `catalogStatus:'draft'` (nháp, chưa cho hiện). Đây chính là API/nguồn dữ liệu ngoài mà user muốn admin panel gọi để "tránh tự nghĩ nội dung".
   - Admin panel (Next.js) nên có **API route riêng** gọi thẳng tới `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json` (hoặc cache lại), cho phép admin search/browse rồi chọn 1 bài để import — y như luồng "Nhập từ nguồn ngoài" đã dựng trong `prototype.html` (`openImportModal` / `renderImportResults` / `pickImportResult`).
2. Sau khi chọn 1 bài từ nguồn ngoài (dữ liệu gốc tiếng Anh): cần **dịch sang tiếng Việt** — gợi ý dùng 1 API dịch (Google Translate API / hoặc gọi Claude API để dịch tự nhiên hơn dịch máy thuần) để tạo bản nháp `name`, `instructions`, `commonMistakes` tiếng Việt, giữ `englishName` gốc.
3. Admin **xem trước & chỉnh sửa** bản dịch/nội dung trong 1 form đầy đủ (đúng UX đã có trong prototype: `openExerciseEditor(id, prefill)`), set `catalogStatus:'draft'` trước.
4. Chỉ khi admin bấm **"Đăng" (Publish)** thì mới ghi thật vào Firestore với `catalogStatus:'published'`, `isActive:true`, và **chạy đúng bộ validate của `publish-exercises.js`** (mục 3.1) trước khi ghi — nếu fail validate thì báo lỗi rõ ràng theo từng field, không ghi.
5. **Không bao giờ ghi đè document đã tồn tại** — logic gốc đã enforce điều này (`findExistingDocuments` trước khi `createDocuments`); API route thật phải giữ đúng hành vi "refuse to overwrite" này.

`functions/scripts/publish-exercises.js` hiện chạy CLI với cờ `--commit --project=X --confirm-project=X` (double-confirm để tránh publish nhầm project) — khi chuyển thành API route, nên giữ tinh thần double-check này (ví dụ: xác nhận `projectId` khớp biến môi trường trước khi ghi), và **luôn mặc định dry-run/validate-only trừ khi admin bấm nút Publish rõ ràng**.

## 5. Bảng màu (đã khớp với app Flutter thật, lấy từ `Nhom04_FitTrack_Prototype.html`)

```css
--navy:#071a3d; --primary:#00408a; --action:#1557b0; --accent:#2672d9;
--bg:#f7fafe; --input:#f1f4f8; --surface:#fff; --outline:#e0e3e7;
--text:#181c1f; --muted:#424752;
--success:#16a36a; --warning:#e59a13; --error:#d64545;
--pale:#d8e2ff; --surface-high:#e9eef6;
```

Bản đã tinh chỉnh cho web admin (bớt xanh lạm dụng, dùng làm nền neutral, giữ accent xanh cho đúng 1 CTA chính/màn hình) — xem token đầy đủ + cách áp dụng trong `<style>` của `prototype.html`:

```css
--bg:#F7F7F8; --surface:#FFFFFF; --surface-2:#EFEFF1; --ink:#181C1F; --ink-muted:#5B6068;
--line:#E4E4E6; --accent:#00408A; --accent-ink:#FFFFFF; --accent-soft:#D8E2FF;
--good:#16A36A/#E1F7EC; --warn:#E59A13/#FFF8E8; --critical:#D64545/#FFF1F1; --info:#1557B0/#E9EEF6;
```

**Nguyên tắc rút ra sau nhiều vòng chỉnh sửa với người dùng thật**: chỉ dùng màu accent xanh đậm (`--accent`) làm nền đặc (fill) cho **đúng 1 nút CTA chính mỗi màn hình**; các hành động lặp lại theo hàng (nút "Đăng" trong từng dòng danh sách...) dùng kiểu text-only/outline (`.btn-accent-text`), không fill; trạng thái active của nav dùng viền trái mỏng thay vì nền đặc — tránh cảm giác "cả trang toàn màu xanh".

## 6. Danh sách màn hình (đã có đủ trong `prototype.html`, click thử để xem UX)

1. **Dashboard** — thống kê tổng quan (số bài tập, số giáo án, user, yêu cầu chờ xử lý), hoạt động gần đây.
2. **Thư viện bài tập (Exercises)**
   - Danh sách + lọc + drawer xem chi tiết.
   - **Nhập từ nguồn ngoài** (modal search free-exercise-db → chọn → dịch nháp → mở editor).
   - **Thêm/sửa thủ công** (form đầy đủ field theo schema mục 3.1).
   - Xoá (soft — set `isActive:false` hay xoá cứng, cần quyết định khi code thật; prototype hiện demo xoá cứng để đơn giản).
3. **Giáo án (Programs)**
   - Danh sách + trạng thái (draft/published/retired/recalled) + drawer xem chi tiết.
   - **Program Builder**: cây Week → Session → Block → Prescription lồng nhau, thêm/xoá từng cấp, chọn bài tập từ thư viện đã publish.
   - Actions theo lifecycle: Publish / Retire / Recall (đúng enum `ProgramLifecycleStatus`).
4. **Người dùng (Users)** — danh sách, đổi role, khoá/mở khoá kèm lý do.
5. **Yêu cầu (Requests)** — danh sách `dataExportRequests` + `accountDeletionRequests`, cập nhật trạng thái xử lý.

## 7. Kế hoạch triển khai theo giai đoạn (đề xuất)

- **Phase 0 — Hạ tầng**: tạo Firebase service account key (Admin SDK), khởi tạo project Next.js + TypeScript, cấu hình biến môi trường (project ID, service account, Firebase client config cho Auth).
- **Phase 1 — Auth guard**: đăng nhập admin qua Firebase Auth (client), middleware/layout verify session + custom claim `role:admin` trước khi vào bất kỳ trang admin nào; trang login riêng.
- **Phase 2 — Dashboard**: đọc thống kê cơ bản (count queries) từ Firestore qua Admin SDK.
- **Phase 3 — Exercises CRUD**: list/detail/create/edit/delete + API route import từ free-exercise-db + dịch + publish (port logic từ `publish-exercises.js`).
- **Phase 4 — Programs CRUD**: list/detail + Program Builder (cấu trúc lồng nhau) + publish/retire/recall, xử lý đúng cơ chế "version bất biến khi published, sửa = tạo version mới".
- **Phase 5 — Users management**: đổi role, khoá/mở khoá.
- **Phase 6 — GDPR Requests**: xem + cập nhật trạng thái `dataExportRequests`/`accountDeletionRequests`.
- **Phase 7 — Deploy**: build, deploy lên Firebase Hosting (hoặc nền tảng đã chọn), kiểm tra lại toàn bộ quyền truy cập.

## 8. Việc cần làm ngay khi bắt đầu ở project mới

1. Đọc toàn bộ file này.
2. Mở `prototype.html` trong trình duyệt (hoặc link artifact ở mục 0) để xem UX/luồng thao tác thực tế trước khi viết component thật.
3. Xác nhận với người dùng: vị trí service account key, project ID Firebase thật, và có Tailwind hay không trước khi scaffold.
4. Bắt đầu từ Phase 0.
