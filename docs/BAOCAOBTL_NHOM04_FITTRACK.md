**TRƯỜNG ĐẠI HỌC THỦY LỢI**

**KHOA CÔNG NGHỆ THÔNG TIN**

**----------\*\*\*----------**

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image1.png" style="width:2.35128in;height:1.95833in" alt="Vector Logo] Trường Đại Học Thuỷ Lợi - TLU - Download Định Dạng EPS, SVG Cho AI, Corel » Hải Triều" />

**BÁO CÁO BÀI TẬP LỚN**

**PHÁT TRIỂN ỨNG DỤNG CHO THIẾT BỊ DI ĐỘNG**

**Đề tài: Xây dựng ứng dụng FitTrack hỗ trợ lựa chọn chương trình, hướng dẫn luyện tập và theo dõi tiến độ**

**Giáo viên hướng dẫn: ThS. Kiều Tuấn Dũng**

**Sinh viên thực hiện:**

| **STT** | **Mã sinh viên** | **Họ và tên**        | **Lớp**     |
|---------|------------------|----------------------|-------------|
| **1**   | **2251061716**   | **Võ Việt Anh**      | **64CNTT2** |
| **2**   | **2251061767**   | **Lê Tiến Hải**      | **64CNTT2** |
| **3**   | **2251061881**   | **Vương Minh Thắng** | **64CNTT2** |

**Hà Nội, năm 2026**

########### MỤC LỤC

[MỤC LỤC [1](#mục-lục)](#mục-lục)

[THÔNG TIN ĐỊNH DANH DỰ ÁN [3](#thông-tin-định-danh-dự-án)](#thông-tin-định-danh-dự-án)

[BẢNG PHÂN CÔNG NHIỆM VỤ VÀ MINH CHỨNG ĐÓNG GÓP [3](#bảng-phân-công-nhiệm-vụ-và-minh-chứng-đóng-góp)](#bảng-phân-công-nhiệm-vụ-và-minh-chứng-đóng-góp)

[PHẦN 1: TỔNG QUAN VÀ XÁC ĐỊNH YÊU CẦU [4](#phần-1-tổng-quan-và-xác-định-yêu-cầu)](#phần-1-tổng-quan-và-xác-định-yêu-cầu)

[1.1 Khảo sát hiện trạng và phát biểu bài toán [4](#khảo-sát-hiện-trạng-và-phát-biểu-bài-toán)](#khảo-sát-hiện-trạng-và-phát-biểu-bài-toán)

[1.2 Tác nhân và hệ thống hỗ trợ [4](#tác-nhân-và-hệ-thống-hỗ-trợ)](#tác-nhân-và-hệ-thống-hỗ-trợ)

[1.3 Danh sách Use Case và sơ đồ tổng thể [5](#danh-sách-use-case-và-sơ-đồ-tổng-thể)](#danh-sách-use-case-và-sơ-đồ-tổng-thể)

[1.4 Đặc tả Use Case trọng tâm - UC05 Thực hiện Active Workout [6](#đặc-tả-use-case-trọng-tâm---uc05-thực-hiện-active-workout)](#đặc-tả-use-case-trọng-tâm---uc05-thực-hiện-active-workout)

[(a) Luồng thay thế và ngoại lệ [7](#luồng-thay-thế-và-ngoại-lệ)](#luồng-thay-thế-và-ngoại-lệ)

[PHẦN 2: PHÂN TÍCH HƯỚNG ĐỐI TƯỢNG [8](#phần-2-phân-tích-hướng-đối-tượng)](#phần-2-phân-tích-hướng-đối-tượng)

[2.1 Trích xuất thực thể nghiệp vụ [8](#trích-xuất-thực-thể-nghiệp-vụ)](#trích-xuất-thực-thể-nghiệp-vụ)

[2.2 Quy tắc nghiệp vụ trọng tâm [8](#quy-tắc-nghiệp-vụ-trọng-tâm)](#quy-tắc-nghiệp-vụ-trọng-tâm)

[Section 1.02 2.3 Biểu đồ trạng thái đối tượng ActiveWorkoutDraft [9](#biểu-đồ-trạng-thái-đối-tượng-activeworkoutdraft)](#biểu-đồ-trạng-thái-đối-tượng-activeworkoutdraft)

[PHẦN 3: THIẾT KẾ HƯỚNG ĐỐI TƯỢNG VÀ KIẾN TRÚC [10](#phần-3-thiết-kế-hướng-đối-tượng-và-kiến-trúc)](#phần-3-thiết-kế-hướng-đối-tượng-và-kiến-trúc)

[3.1 Kiến trúc phân lớp theo mã nguồn [10](#kiến-trúc-phân-lớp-theo-mã-nguồn)](#kiến-trúc-phân-lớp-theo-mã-nguồn)

[3.2 Sơ đồ lớp thiết kế chi tiết rút gọn [11](#sơ-đồ-lớp-thiết-kế-chi-tiết-rút-gọn)](#sơ-đồ-lớp-thiết-kế-chi-tiết-rút-gọn)

[3.3 Biểu đồ tuần tự hoàn thành một hiệp [12](#biểu-đồ-tuần-tự-hoàn-thành-một-hiệp)](#biểu-đồ-tuần-tự-hoàn-thành-một-hiệp)

[Section 1.03 3.4 Mẫu thiết kế áp dụng [12](#mẫu-thiết-kế-áp-dụng)](#mẫu-thiết-kế-áp-dụng)

[PHẦN 4: THIẾT KẾ CƠ SỞ DỮ LIỆU VÀ GIAO DIỆN [14](#phần-4-thiết-kế-cơ-sở-dữ-liệu-và-giao-diện)](#phần-4-thiết-kế-cơ-sở-dữ-liệu-và-giao-diện)

[4.1 Lưu trữ cục bộ và dữ liệu Firebase [14](#lưu-trữ-cục-bộ-và-dữ-liệu-firebase)](#lưu-trữ-cục-bộ-và-dữ-liệu-firebase)

[Section 1.04 4.2 Ánh xạ đối tượng - dữ liệu [14](#ánh-xạ-đối-tượng---dữ-liệu)](#ánh-xạ-đối-tượng---dữ-liệu)

[Section 1.05 4.3 Thiết kế luồng giao diện [15](#thiết-kế-luồng-giao-diện)](#thiết-kế-luồng-giao-diện)

[PHẦN 5: CÀI ĐẶT MÃ NGUỒN VÀ QUẢN LÝ TRẠNG THÁI [17](#phần-5-cài-đặt-mã-nguồn-và-quản-lý-trạng-thái)](#phần-5-cài-đặt-mã-nguồn-và-quản-lý-trạng-thái)

[5.1 Cấu trúc mã nguồn [17](#cấu-trúc-mã-nguồn)](#cấu-trúc-mã-nguồn)

[5.2 Ghép chương trình deterministic [17](#ghép-chương-trình-deterministic)](#ghép-chương-trình-deterministic)

[5.3 Quản lý state Active Workout [17](#quản-lý-state-active-workout)](#quản-lý-state-active-workout)

[5.4 AI Camera Coach và quyền riêng tư [18](#ai-camera-coach-và-quyền-riêng-tư)](#ai-camera-coach-và-quyền-riêng-tư)

[5.5 Đồng bộ, notification và khả năng phục hồi [18](#đồng-bộ-notification-và-khả-năng-phục-hồi)](#đồng-bộ-notification-và-khả-năng-phục-hồi)

[PHẦN 6: KIỂM THỬ ĐỐI TƯỢNG VÀ ĐẢM BẢO CHẤT LƯỢNG [20](#phần-6-kiểm-thử-đối-tượng-và-đảm-bảo-chất-lượng)](#phần-6-kiểm-thử-đối-tượng-và-đảm-bảo-chất-lượng)

[6.1 Kiểm thử đơn vị lớp đối tượng (Class-Level Unit Testing) [20](#kiểm-thử-đơn-vị-lớp-đối-tượng-class-level-unit-testing)](#kiểm-thử-đơn-vị-lớp-đối-tượng-class-level-unit-testing)

[6.2 Kiểm tra tuân thủ chuẩn mã nguồn (flutter analyze) [21](#kiểm-tra-tuân-thủ-chuẩn-mã-nguồn-flutter-analyze)](#kiểm-tra-tuân-thủ-chuẩn-mã-nguồn-flutter-analyze)

[6.3 Kiểm thử Functions bằng Node.js [22](#kiểm-thử-functions-bằng-node.js)](#kiểm-thử-functions-bằng-node.js)

[6.4 Ma trận tổng hợp kết quả kiểm thử [22](#ma-trận-tổng-hợp-kết-quả-kiểm-thử)](#ma-trận-tổng-hợp-kết-quả-kiểm-thử)

[6.5 Ma trận kiểm thử thủ công [24](#ma-trận-kiểm-thử-thủ-công)](#ma-trận-kiểm-thử-thủ-công)

[PHẦN 7: MINH CHỨNG PHÁT TRIỂN VÀ TRUNG THỰC HỌC THUẬT [24](#phần-7-minh-chứng-phát-triển-và-trung-thực-học-thuật)](#phần-7-minh-chứng-phát-triển-và-trung-thực-học-thuật)

[7.1 Thống kê repository [24](#thống-kê-repository)](#thống-kê-repository)

[7.2 Pull Request và commit đại diện [25](#pull-request-và-commit-đại-diện)](#pull-request-và-commit-đại-diện)

[PHẦN 8: TỔNG KẾT VÀ HƯỚNG PHÁT TRIỂN [26](#phần-8-tổng-kết-và-hướng-phát-triển)](#phần-8-tổng-kết-và-hướng-phát-triển)

[8.1 Kết quả đạt được [26](#kết-quả-đạt-được)](#kết-quả-đạt-được)

[8.2 Hạn chế hiện tại [26](#hạn-chế-hiện-tại)](#hạn-chế-hiện-tại)

[8.3 Định hướng phát triển [26](#section-15)](#section-15)

########### THÔNG TIN ĐỊNH DANH DỰ ÁN

| **STT** | **Thuộc tính**        | **Thông tin**                                                                       |
|---------|-----------------------|-------------------------------------------------------------------------------------|
| 1       | Tên đề tài            | FitTrack - Ứng dụng theo dõi sức khỏe và luyện tập                                  |
| 2       | Học phần              | CSE441 - Phát triển ứng dụng di động                                                |
| 3       | Nhóm thực hiện        | Nhóm 04                                                                             |
| 4       | Repository            | https://github.com/acevitdz/FitTrack                                                |
| 5       | Link File Release APK | <https://github.com/acevitdz/FitTrack/releases/download/v1.0.0/FitTrack-v1.0.0.apk> |
| 6       | Nhánh và bản chốt     | main - commit c756db8, ngày 10/08/2026                                              |
| 7       | Công nghệ chính       | Flutter/Dart, Firebase, SharedPreferences, ML Kit Pose Detection                    |

##  BẢNG PHÂN CÔNG NHIỆM VỤ VÀ MINH CHỨNG ĐÓNG GÓP

| **STT** | **Họ và tên**    | **MSSV**   | **Vai trò trong OOAD**                          | **Nhiệm vụ chính được phân công**                                                                                                                                            | **Git/PR**                       | **% đóng góp** |
|---------|------------------|------------|-------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------|----------------|
| 1       | Lê Tiến Hải      | 2251061767 | Phân tích yêu cầu & UI/UX Designer              | Phân tích yêu cầu tài khoản và thiết lập ban đầu; thiết kế luồng hồ sơ, chỉ số cơ thể, tiến độ và thành tích.                                                                | Letienhai1508; 5 commit; PR \#3  | 30%            |
| 2       | Vương Minh Thắng | 2251061881 | Domain Model, Data Designer & QA                | Mô hình hóa Exercise/Program; thiết kế catalog và thư viện bài tập; xây dựng quy tắc kiểm tra dữ liệu và kiểm thử mô hình.                                                   | 2imthang; 10 commit; PR \#1, \#2 | 30%            |
| 3       | Võ Việt Anh      | 2251061716 | Trưởng nhóm / OOAD Architect & Integration Lead | Use Case và kiến trúc; thiết kế chương trình luyện tập, mức độ sẵn sàng và Active Workout; tích hợp nhắc lịch, Camera Coach AI; hoàn tất tích hợp và kiểm thử toàn hệ thống. | acevitdz; 32 commit; PR \#4      | 40%            |
|         | **TỔNG CỘNG**    |            |                                                 |                                                                                                                                                                              |                                  | **100%**       |





########### PHẦN 1: TỔNG QUAN VÀ XÁC ĐỊNH YÊU CẦU

## 1.1 Khảo sát hiện trạng và phát biểu bài toán

Mọi người ai cũng muốn có cho mình 1 thân hình đẹp , 1 sức khỏe tốt . Nhưng với những người mới làm quen với việc tập luyện thông thường phải tự tìm bài, tự sắp lịch, tự ghi kết quả và tự tổng hợp tiến độ qua nhiều công cụ rời rạc. Cách làm này tạo ra bốn vấn đề: kế hoạch thiếu nhất quán; khó duy trì thói quen; dữ liệu lịch sử dễ sai lệch do nhập thủ công; và hướng dẫn kỹ thuật chưa gắn với từng hiệp tập.

FitTrack giải quyết bài toán bằng một luồng có kiểm soát: người dùng khai báo hồ sơ, hệ thống ghép một ProgramVersion đã phát hành, tạo lịch occurrence, hướng dẫn buổi tập bằng state machine và chỉ ghi nhận các sự kiện được xác nhận. Ứng dụng không cho người dùng tự kê prescription phức tạp trong phiên bản hiện tại. Camera Coach chỉ là cơ chế hỗ trợ đếm squat trên Android, khung hình và landmark không được lưu hoặc tải lên Firebase.

**Mục tiêu cốt lõi:** tạo một trải nghiệm luyện tập có thể phục hồi, có truy vết phiên bản nội dung, có kiểm soát an toàn và cho phép xem lại tiến độ từ dữ liệu đã xác nhận.

## 1.2 Tác nhân và hệ thống hỗ trợ

| **Tác nhân/thành phần** | **Loại**        | **Quyền và trách nhiệm**                                                        |
|-------------------------|-----------------|---------------------------------------------------------------------------------|
| Khách                   | Chưa đăng nhập  | Splash, đăng ký, đăng nhập, quên mật khẩu                                       |
| Người dùng              | Đã đăng nhập    | Onboarding, chương trình, workout, tiến độ, thư viện, hồ sơ và cài đặt          |
| Firebase                | Hệ thống hỗ trợ | Authentication, Firestore, Storage, Messaging; không phải actor nghiệp vụ chính |
| Android/ML Kit          | Hệ thống hỗ trợ | Camera, Pose Detection, notification và TTS theo khả năng nền tảng              |

## 1.3 Danh sách Use Case và sơ đồ tổng thể

1.  UC01 - Đăng ký, đăng nhập, đăng xuất và yêu cầu đặt lại mật khẩu.

2.  UC02 - Hoàn thành onboarding và ghi nhận Body Metrics ban đầu.

3.  UC03 - Ghép ProgramVersion published và tạo ProgramEnrollment/WorkoutOccurrence.

4.  UC04 - Chọn readiness, dời hoặc bỏ qua một occurrence.

5.  UC05 - Thực hiện Active Workout bằng Guided Confirmation.

6.  UC06 - Dùng AI Camera Coach cho squat trên Android và fallback an toàn.

7.  UC07 - Khôi phục draft, tạm dừng, tiếp tục hoặc kết thúc sớm buổi tập.

8.  UC08 - Xem tiến độ, streak, thành tích, phân bổ nhóm cơ và chi tiết completion.

9.  UC09 - Cập nhật cân nặng, chiều cao và xem biểu đồ BMI/cân nặng.

10. UC10 - Tìm kiếm, lọc và yêu thích bài tập trong thư viện chỉ đọc.

11. UC11 - Quản lý hồ sơ, theme, hệ đơn vị, Voice Coach và haptic.

12. UC12 - Cấu hình nhắc lịch từ occurrence và xử lý deep-link an toàn.

13. UC13 - Gửi yêu cầu xuất dữ liệu hoặc xóa tài khoản; xem dữ liệu legacy ở chế độ chỉ đọc.

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image2.png" title="Sơ đồ Use Case tổng thể của hệ thống FitTrack" style="width:6.2in;height:3.78889in" alt="Sơ đồ Use Case tổng thể của hệ thống FitTrack" />

Hình 1.1. Sơ đồ Use Case tổng thể của FitTrack

## 1.4 Đặc tả Use Case trọng tâm - UC05 Thực hiện Active Workout

| **Thuộc tính**   | **Mô tả**                                                                                          |
|------------------|----------------------------------------------------------------------------------------------------|
| Tác nhân chính   | Người dùng đã đăng nhập và hoàn thành onboarding                                                   |
| Tiền điều kiện   | Có occurrence hợp lệ; không có draft của occurrence khác; snapshot của session tạo được            |
| Kích hoạt        | Người dùng chọn readiness và bấm bắt đầu buổi tập                                                  |
| Hậu điều kiện    | Draft được xóa sau khi completion lưu thành công; occurrence cập nhật completed/partiallyCompleted |
| Dữ liệu truy vết | ProgramVersion ID, session snapshot, SetEvent, confirmation mode và idempotency key                |

14. Controller khởi tạo phase preparing, snapshot bài tập và con trỏ hiệp hiện tại.

15. Người dùng chọn Guided hoặc AI Camera. Nếu nền tảng/bài tập không đủ điều kiện, hệ thống chuyển về Guided.

16. Khi bắt đầu, controller chuyển sang working và ghi thời điểm bắt đầu.

17. Mỗi lần hoàn thành, làm lại hoặc bỏ qua hiệp tạo một SetEvent. Bỏ qua bắt buộc có lý do.

18. Nếu hiệp có thời gian nghỉ, hệ thống lưu restEndsAt; pause đóng băng active duration và thời gian nghỉ còn lại.

19. Mỗi transition tăng phaseId và lưu checkpoint theo UID để callback cũ không làm hỏng state mới.

20. Khi kết thúc, controller đi qua finishing; completion dùng idempotency key ổn định để retry không tạo bản ghi trùng.

### Luồng thay thế và ngoại lệ

21. Camera hoặc ML Kit lỗi: hiển thị lý do và tiếp tục bằng Guided Confirmation.

22. Người dùng nhấn Back: pause, lưu draft và trở về Trang chủ; không tự tạo completion.

23. Lưu completion lỗi: giữ phase finishing và cho phép thử lại với cùng idempotency key.

24. Người dùng bỏ buổi: xác nhận hành động, xóa draft và đánh dấu occurrence skipped/cancelled theo ngữ cảnh.

########### PHẦN 2: PHÂN TÍCH HƯỚNG ĐỐI TƯỢNG

## 2.1 Trích xuất thực thể nghiệp vụ

| **Lớp/thực thể**   | **Trách nhiệm nghiệp vụ**                                                           |
|--------------------|-------------------------------------------------------------------------------------|
| UserProfile        | Hồ sơ tài khoản, chỉ số hiện tại, preferences và trạng thái onboarding              |
| ProgramVersion     | Phiên bản chương trình đã phát hành, cadence, tuần/buổi/block, nguồn và safety copy |
| ProgramEnrollment  | Liên kết người dùng với ProgramVersion cụ thể; bảo toàn lịch sử khi catalog đổi     |
| WorkoutOccurrence  | Một buổi dự kiến theo lịch, readiness và trạng thái thực hiện                       |
| ActiveWorkoutDraft | State có thể phục hồi: phase, con trỏ, event, timer và snapshot                     |
| WorkoutCompletion  | Kết quả đã xác nhận cùng idempotency key, snapshot và confirmation evidence         |
| WeightEntry        | Cân nặng, snapshot chiều cao, thời điểm và BMI suy ra                               |
| Exercise           | Metadata bài tập, hướng dẫn, lỗi thường gặp, media và trạng thái active             |
| PoseCoachResult    | Kết quả tạm của pipeline squat: phase, rep count, confidence và feedback            |

Ranh giới quan trọng của mô hình là tách nội dung phát hành khỏi dữ liệu thực thi. ProgramVersion và WorkoutSessionSnapshot bảo toàn ngữ cảnh; ActiveWorkoutDraft lưu trạng thái đang diễn ra; WorkoutCompletion chỉ lưu sự kiện đã xác nhận. Các model WorkoutPlan, WorkoutSchedule và workout_completion.dart cũ vẫn tồn tại chủ yếu để đọc dữ liệu legacy, không phải luồng tạo dữ liệu mới.

## 2.2 Quy tắc nghiệp vụ trọng tâm

| **Mã** | **Quy tắc**                                                     |
|--------|-----------------------------------------------------------------|
| BR-01  | Dữ liệu riêng phải được phân tách theo UID.                     |
| BR-02  | Chỉ exercise active và ProgramVersion published được phân phối. |
| BR-03  | Enrollment và completion phải ghim version/snapshot.            |
| BR-04  | Người dùng không tự sửa prescription trong luồng hiện tại.      |
| BR-05  | Guided Confirmation không suy ra rep count hoặc confidence.     |
| BR-06  | Completion retry phải idempotent.                               |
| BR-07  | Workout streak và Body Metrics streak không được trộn.          |
| BR-08  | Camera frame/video/landmark không được lưu hoặc upload.         |
| BR-09  | Dữ liệu legacy chỉ đọc và không tham gia analytics mới.         |
| BR-10  | FitTrack không chẩn đoán hoặc thay thế tư vấn y khoa.           |

## 2.3 Biểu đồ trạng thái đối tượng ActiveWorkoutDraft

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image3.png" title="Biểu đồ trạng thái Active Workout từ preparing đến completed hoặc discarded" style="width:6.2in;height:3.78889in" alt="Biểu đồ trạng thái Active Workout từ preparing đến completed hoặc discarded" />

Hình 2.1. State machine của Active Workout theo enum WorkoutPhase

State machine thực tế có tám phase: preparing, countingDown, working, resting, paused, finishing, completed và discarded. working có thể chuyển sang resting sau một hiệp, paused khi người dùng tạm dừng, finishing khi hết nội dung hoặc kết thúc sớm. Mọi transition quan trọng thay đổi phaseId để loại bỏ callback trễ; timer nghỉ lấy restEndsAt làm nguồn thời gian thật.

########### PHẦN 3: THIẾT KẾ HƯỚNG ĐỐI TƯỢNG VÀ KIẾN TRÚC

## 3.1 Kiến trúc phân lớp theo mã nguồn

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image4.png" title="Sơ đồ kiến trúc bốn lớp của mã nguồn FitTrack" style="width:6.2in;height:3.78889in" alt="Sơ đồ kiến trúc bốn lớp của mã nguồn FitTrack" />

Hình 3.1. Phân lớp trách nhiệm trong source FitTrack

Mã nguồn FitTrack hiện tại không triển khai Repository Pattern hoặc Riverpod. Thay vào đó, dự án dùng ChangeNotifier làm cơ chế observer; AppState giữ trạng thái ứng dụng và điều phối đồng bộ, còn ActiveWorkoutController quản lý state machine của buổi tập. Các service domain giữ luật deterministic, trong khi FirebaseGateway và LocalStore bao bọc hạ tầng dữ liệu.

| **Lớp**             | **Vị trí**                                               | **Trách nhiệm**                                                               |
|---------------------|----------------------------------------------------------|-------------------------------------------------------------------------------|
| Presentation        | lib/screens, lib/widgets, lib/theme                      | Hiển thị Material 3, route theo state, form và phản hồi lỗi                   |
| State/Orchestration | lib/state/app_state.dart; active_workout_controller.dart | Phiên đăng nhập, onboarding, enrollment, draft, completion và notifyListeners |
| Domain              | lib/models; program_matcher.dart; pose_rule_engine.dart  | Model bất biến, luật ghép chương trình, state transition và pose feedback     |
| Data/Platform       | firebase_gateway.dart; local_store.dart; adapters        | Firebase, SharedPreferences, Camera, ML Kit, notification và TTS              |

## 3.2 Sơ đồ lớp thiết kế chi tiết rút gọn

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image5.png" title="Sơ đồ lớp rút gọn cho hồ sơ, chương trình, lịch, draft và completion" style="width:6.2in;height:3.78889in" alt="Sơ đồ lớp rút gọn cho hồ sơ, chương trình, lịch, draft và completion" />

Hình 3.2. Quan hệ giữa hồ sơ, chương trình, lịch và workout snapshot

ProgramEnrollment tham chiếu ProgramVersion thay vì chỉ tham chiếu Program để bảo toàn phiên bản. WorkoutOccurrence biểu diễn một session cụ thể trên lịch. Khi bắt đầu, session và exercise được chụp thành snapshot trong ActiveWorkoutDraft; completion tiếp tục lưu snapshot cùng SetEvent. Thiết kế này ngăn thay đổi catalog làm biến dạng lịch sử.

## 3.3 Biểu đồ tuần tự hoàn thành một hiệp

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image6.png" title="Biểu đồ tuần tự hoàn thành một hiệp tập và lưu checkpoint" style="width:6.2in;height:3.78889in" alt="Biểu đồ tuần tự hoàn thành một hiệp tập và lưu checkpoint" />

Hình 3.3. Luồng UI - Controller - AppState - Local/Firebase

UI chỉ phát sinh intent. ActiveWorkoutController kiểm tra phase, tạo SetEvent và chuyển con trỏ; AppState nhận draft mới, lưu checkpoint theo UID và thử đồng bộ. Nếu cloud sync thất bại, thao tác vẫn còn trong cache local, tuy nhiên source hiện chưa có durable retry queue hoặc conflict policy hoàn chỉnh.

## 3.4 Mẫu thiết kế áp dụng

| **Mẫu**         | **Nơi áp dụng**                                              | **Mục đích**                                                         |
|-----------------|--------------------------------------------------------------|----------------------------------------------------------------------|
| Observer        | AppState và ActiveWorkoutController kế thừa ChangeNotifier   | UI phản ứng với thay đổi state mà không tự quản lý dữ liệu nghiệp vụ |
| State Machine   | WorkoutPhase và các transition trong ActiveWorkoutController | Kiểm soát vòng đời workout, pause/resume, rest và completion         |
| Policy/Strategy | ProgramMatcher, ReadinessVariant, ProgressionEngine          | Tách luật lựa chọn chương trình và biến thể theo readiness           |
| Snapshot        | WorkoutSessionSnapshot, WorkoutExerciseSnapshot              | Bảo toàn nội dung đã dùng trong draft và lịch sử                     |
| Version Pinning | ProgramEnrollment.programVersionId                           | Không để catalog mới làm thay đổi enrollment cũ                      |
| Adapter/Gateway | PoseDetectionAdapter, FirebaseGateway                        | Cách ly API nền tảng khỏi logic domain                               |
| Idempotency     | WorkoutCompletion.idempotencyKey                             | Retry lưu completion không tạo bản ghi trùng                         |

########### PHẦN 4: THIẾT KẾ CƠ SỞ DỮ LIỆU VÀ GIAO DIỆN

## 4.1 Lưu trữ cục bộ và dữ liệu Firebase

LocalStore dùng SharedPreferences để lưu snapshot state theo UID, cờ phiên và authenticated UID. ActiveWorkoutDraftStore dùng key riêng cho mỗi UID; dữ liệu lỗi định dạng không được làm ứng dụng crash hoặc gán cho tài khoản khác. Firebase cung cấp Auth, Firestore và Storage; khi Firebase không khởi tạo được, ứng dụng chuyển sang chế độ local phục vụ phát triển, nhưng chế độ này không thay thế xác thực production.

| **Đường dẫn**                          | **Mục đích**                                          |
|----------------------------------------|-------------------------------------------------------|
| users/{uid}                            | Hồ sơ và trường quyền/trạng thái tài khoản            |
| users/{uid}/appState/current           | Snapshot trạng thái ứng dụng của người dùng           |
| users/{uid}/weightActivityDays/{date}  | Ngày hoạt động Body Metrics                           |
| users/{uid}/workoutActivityDays/{date} | Ngày hoàn thành workout                               |
| exercises/{exerciseId}                 | Catalog bài tập active, người dùng chỉ đọc            |
| programs/{programId}                   | Thông tin chương trình                                |
| programVersions/{versionId}            | Cây nội dung published, cadence, nguồn và safety copy |
| dataExportRequests/{uid}               | Yêu cầu xuất dữ liệu; cần backend worker              |
| accountDeletionRequests/{uid}          | Yêu cầu xóa tài khoản; chưa xóa ngay trong app        |

## 4.2 Ánh xạ đối tượng - dữ liệu

Các model cung cấp toJson/fromJson hoặc ánh xạ tương đương. Trường enum được lưu bằng name; timestamp được chuẩn hóa; snapshot giữ các thuộc tính cần hiển thị lịch sử. Firestore Rules chặn người dùng sửa catalog và trường quyền, đồng thời chỉ cho truy cập dữ liệu thuộc UID hiện tại.

> Map\<String, dynamic\> toJson() =\> {
>
> 'type': type,
>
> 'label': label,
>
> 'minimum': minimum,
>
> 'maximum': maximum,
>
> };
>
> factory WorkoutTargetContext.fromJson(Map\<String, dynamic\> json) =\>
>
> WorkoutTargetContext(
>
> type: json\['type'\] as String? ?? 'unknown',
>
> label: json\['label'\] as String? ?? '',
>
> minimum: (json\['minimum'\] as num?)?.toInt(),
>
> maximum: (json\['maximum'\] as num?)?.toInt(),
>
> );

Đoạn mã 4.1. Ví dụ ánh xạ JSON trong models/active_workout.dart

## 4.3 Thiết kế luồng giao diện

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image7.png" title="Sơ đồ luồng điều hướng từ Splash đến MainShell và Active Workout" style="width:6.2in;height:3.78889in" alt="Sơ đồ luồng điều hướng từ Splash đến MainShell và Active Workout" />

Hình 4.1. Luồng điều hướng theo auth/onboarding state và MainShell

Sau Splash khoảng 900 ms, app.dart chọn Login, Onboarding hoặc MainShell theo state. MainShell có bốn tab Trang chủ, Chương trình, Tiến độ và Hồ sơ trong IndexedStack. Active Workout là luồng riêng nhưng có checkpoint; khi Back, controller pause và trở về Trang chủ. Notification payload today: đưa về Trang chủ, còn active: chỉ mở lại draft khi occurrence tương ứng còn hợp lệ.

| **Màn hình**   | **Nội dung và hành vi chính**                                                  |
|----------------|--------------------------------------------------------------------------------|
| Đăng nhập      | Email/mật khẩu, validation, quên mật khẩu; Google/Facebook chỉ báo chưa hỗ trợ |
| Onboarding     | Ba bước: phạm vi an toàn, Body Metrics, lựa chọn chương trình                  |
| Trang chủ      | Ưu tiên draft đang dở; nếu không có thì hiển thị occurrence/readiness          |
| Chương trình   | Chỉ đọc version, tuần, buổi, block, prescription, nguồn và safety copy         |
| Active Workout | preparing/working/resting/paused/finishing/summary; Guided hoặc AI Squat       |
| Tiến độ        | 7 ngày, 30 ngày, toàn bộ; completion, streak, nhóm cơ, BMI và legacy link      |
| Hồ sơ          | Avatar, preferences, theme, đơn vị, thư viện, nhắc lịch và yêu cầu dữ liệu     |

########### PHẦN 5: CÀI ĐẶT MÃ NGUỒN VÀ QUẢN LÝ TRẠNG THÁI

## 5.1 Cấu trúc mã nguồn

> lib/
>
> models/ 13 tệp model nghiệp vụ và legacy
>
> services/ 24 tệp luật nghiệp vụ, đồng bộ và adapter nền tảng
>
> state/ AppState dùng ChangeNotifier
>
> screens/ 23 tệp màn hình theo nhóm chức năng
>
> widgets/ component dùng lại và Camera Coach panel
>
> data/ seed data, catalog và training route
>
> test/ 23 tệp kiểm thử Dart/Flutter
>
> functions/ script Node.js quản trị catalog và media Firebase

Snapshot phân tích có 73 tệp Dart trong lib với khoảng 22.977 dòng, 13 tệp model, 24 tệp service và 23 tệp màn hình. Dự án còn có Cloud Functions/scripts Node.js cho publish, review, dedupe bài tập và quản lý media; các công cụ này không xuất hiện như chức năng biên soạn catalog trong ứng dụng người dùng.

## 5.2 Ghép chương trình deterministic

ProgramMatcher chỉ xét ProgramVersion published và Guided Confirmation khả dụng. Population, experience, equipment và cadence là gate; goal là gate của match thông thường nhưng fallback cấu hình có thể nới goal. Audience và mức khớp equipment được dùng để xếp hạng. Kết quả hòa tiếp tục so publishedAt và ID, nhờ đó cùng một input cho cùng kết quả.

> bool \_passesFallbackGate(
>
> ProgramVersion version,
>
> UserTrainingPreferences preferences,
>
> ) =\>
>
> version.status == ProgramLifecycleStatus.published &&
>
> version.guidedConfirmationAvailable &&
>
> \_contains(version.populationKeys, preferences.populationKey) &&
>
> \_contains(version.experienceKeys, preferences.experienceKey) &&
>
> version.cadence.supports(preferences.sessionsPerWeek) &&
>
> \_hasRequiredEquipment(
>
> required: version.equipmentKeys,
>
> available: preferences.equipmentKeys,
>
> );

Đoạn mã 5.1. Safety gate trong services/program_matcher.dart

## 5.3 Quản lý state Active Workout

ActiveWorkoutController kế thừa ChangeNotifier và giữ draft hiện tại. Mỗi thao tác kiểm tra phase trước khi thay đổi; complete tạo SetEvent.completed, redo không di chuyển con trỏ, skip yêu cầu lý do. Timer nghỉ dựa trên restEndsAt, không tin vào số tick giao diện. Back khỏi working/resting thực hiện pause và checkpoint. Khi hoàn tất, controller tạo WorkoutCompletion với idempotency key để AppState lưu an toàn.

> enum WorkoutPhase {
>
> preparing,
>
> countingDown,
>
> working,
>
> resting,
>
> paused,
>
> finishing,
>
> completed,
>
> discarded,
>
> }
>
> enum WorkoutConfirmationMode { aiCamera, guided }
>
> enum SetEventStatus { completed, redone, skipped }

Đoạn mã 5.2. Các trạng thái chính trong models/active_workout.dart

## 5.4 AI Camera Coach và quyền riêng tư

Camera Coach chỉ hỗ trợ các ID Squat đã định nghĩa, trên Android và khi prescription có pose rule squat_pose_v1. Camera tắt audio; service chỉ cho một inference hoạt động. PoseRuleEngine chọn bên cơ thể có landmark chất lượng tốt hơn và yêu cầu chuỗi standing - descending - bottom - ascending - standing ổn định. Frame cũ, visibility/confidence thấp hoặc squat chưa đủ sâu không được tính rep.

25. Không lưu hoặc upload frame, video và landmark.

26. Không hỗ trợ Web, bài khác Squat hoặc thiếu quyền camera thì fallback sang Guided.

27. Người dùng có thể đổi camera hoặc tắt camera bất kỳ lúc nào.

28. AI evidence chỉ gắn vào SetEvent khi hiệp thực sự hoàn thành ở mode aiCamera.

## 5.5 Đồng bộ, notification và khả năng phục hồi

AppState scope cache theo UID và thử đồng bộ snapshot qua FirebaseGateway. Local cache giúp không mất thao tác khi cloud sync lỗi, nhưng chưa có hàng đợi retry bền vững hoặc giải quyết xung đột hoàn chỉnh. Notification được lập từ occurrence sau khi người dùng cấp quyền; TTS chỉ đọc cue có sẵn và không thay đổi state machine nếu lỗi. Draft lưu sau các transition để có thể tiếp tục khi ứng dụng mở lại.

########### PHẦN 6: KIỂM THỬ ĐỐI TƯỢNG VÀ ĐẢM BẢO CHẤT LƯỢNG

## 6.1 Kiểm thử đơn vị lớp đối tượng (Class-Level Unit Testing)

Nhóm chạy trực tiếp tệp models_test.dart để xác minh việc chuyển đổi dữ liệu hai chiều của hồ sơ, phép tính BMI, khả năng tương thích dữ liệu đo cũ và thuộc tính hiển thị của thư viện bài tập.

**Lệnh thực hiện:**

> flutter test test/models_test.dart -r expanded

**Kết quả:**

> 00:00 +0: profile round trip keeps current body metrics and derives BMI  
> 00:00 +1: body measurement keeps a height snapshot for historical BMI  
> 00:00 +2: migrated measurement without height reports unknown BMI, not zero  
> 00:00 +3: exercise library visibility defaults to visible and round trips  
> 00:00 +4: All tests passed!

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image8.png" title="Kết quả kiểm thử models_test.dart với bốn ca kiểm thử đạt" style="width:5.70866in;height:1.18314in" alt="Kết quả kiểm thử models_test.dart với bốn ca kiểm thử đạt" />

Hình 6.1. Kết quả kiểm thử models_test.dart: 4/4 ca kiểm thử PASS

Kiểm thử toàn bộ dự án Flutter

**Lệnh thực hiện:**

> flutter test -r expanded

**Dòng tổng kết:**

> 00:12 +99: All tests passed!

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image9.png" title="Kết quả chạy toàn bộ bộ kiểm thử Flutter với 99 ca kiểm thử đạt" style="width:5.59055in;height:3.45627in" alt="Kết quả chạy toàn bộ bộ kiểm thử Flutter với 99 ca kiểm thử đạt" />

Hình 6.2. Kết quả toàn bộ Flutter test: 99/99 ca kiểm thử PASS

## 6.2 Kiểm tra tuân thủ chuẩn mã nguồn (flutter analyze)

**Lệnh thực hiện:**

> flutter analyze

**Kết quả:**

> Analyzing FitTrack...  
> No issues found! (ran in 6.1s)

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image10.png" title="Kết quả flutter analyze không phát hiện lỗi" style="width:5.70866in;height:0.65576in" alt="Kết quả flutter analyze không phát hiện lỗi" />

Hình 6.3. Kết quả phân tích mã nguồn: không phát hiện lỗi, cảnh báo hoặc lint

## 6.3 Kiểm thử Functions bằng Node.js

Bộ kiểm thử trong thư mục functions kiểm tra quy tắc phát hành danh mục, đối chiếu tham chiếu chương trình - bài tập, chuẩn hóa nội dung cũ, xử lý media và phát hiện dữ liệu trùng.

**Lệnh thực hiện:**

> cd functions  
> npm test

**Kết quả tổng hợp:**

> tests 31  
> suites 0  
> pass 31  
> fail 0  
> cancelled 0  
> skipped 0  
> todo 0  
> duration_ms 172.5883

<img src="../../../Downloads/BAOCAOBTL_NHOM04_FITTRACK_markdown/media/image11.png" title="Kết quả npm test với 31 ca kiểm thử đạt và không có lỗi" style="width:5.51181in;height:3.6476in" alt="Kết quả npm test với 31 ca kiểm thử đạt và không có lỗi" />

Hình 6.4. Kết quả kiểm thử Functions: 31/31 ca kiểm thử PASS, 0 FAIL

## 6.4 Ma trận tổng hợp kết quả kiểm thử

<table>
<colgroup>
<col style="width: 6%" />
<col style="width: 19%" />
<col style="width: 28%" />
<col style="width: 32%" />
<col style="width: 12%" />
</colgroup>
<thead>
<tr class="header">
<th><p id="stt" class="heading unnumbered">STT</p></th>
<th><p id="phạm-vi" class="heading unnumbered">Phạm vi</p></th>
<th><p id="lệnhtệp-kiểm-thử" class="heading unnumbered">Lệnh/Tệp kiểm thử</p></th>
<th><p id="kết-quả-thực-tế" class="heading unnumbered">Kết quả thực tế</p></th>
<th><p id="trạng-thái" class="heading unnumbered">Trạng thái</p></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><p id="section-4" class="heading unnumbered">1</p></td>
<td><p id="model-và-body-metrics" class="heading unnumbered">Model và Body Metrics</p></td>
<td><p id="flutter-test-testmodels_test.dart--r-expanded" class="heading unnumbered">flutter test test/models_test.dart -r expanded</p></td>
<td><p id="ca-kiểm-thử-đạt" class="heading unnumbered">4/4 ca kiểm thử đạt</p></td>
<td><p id="pass" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="even">
<td><p id="section-5" class="heading unnumbered">2</p></td>
<td><p id="toàn-bộ-dự-án-flutter" class="heading unnumbered">Toàn bộ dự án Flutter</p></td>
<td><p id="flutter-test--r-expanded" class="heading unnumbered">flutter test -r expanded</p></td>
<td><p id="ca-kiểm-thử-đạt-1" class="heading unnumbered">99/99 ca kiểm thử đạt</p></td>
<td><p id="pass-1" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="odd">
<td><p id="section-6" class="heading unnumbered">3</p></td>
<td><p id="tuân-thủ-mã-nguồn" class="heading unnumbered">Tuân thủ mã nguồn</p></td>
<td><p id="flutter-analyze" class="heading unnumbered">flutter analyze</p></td>
<td><p id="no-issues-found-hoàn-thành-trong-6.1-giây" class="heading unnumbered">No issues found; hoàn thành trong 6.1 giây</p></td>
<td><p id="pass-2" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="even">
<td><p id="section-7" class="heading unnumbered">4</p></td>
<td><p id="functionsnode.js" class="heading unnumbered">Functions/Node.js</p></td>
<td><p id="npm-test" class="heading unnumbered">npm test</p></td>
<td><p id="ca-kiểm-thử-đạt-0-fail" class="heading unnumbered">31/31 ca kiểm thử đạt; 0 fail</p></td>
<td><p id="pass-3" class="heading unnumbered">PASS</p></td>
</tr>
</tbody>
</table>


## 6.5 Ma trận kiểm thử thủ công 

<table>
<colgroup>
<col style="width: 6%" />
<col style="width: 21%" />
<col style="width: 28%" />
<col style="width: 31%" />
<col style="width: 12%" />
</colgroup>
<thead>
<tr class="header">
<th><p id="stt-1" class="heading unnumbered">STT</p></th>
<th><p id="kịch-bản-kiểm-thử" class="heading unnumbered">Kịch bản kiểm thử</p></th>
<th><p id="điều-kiệndữ-liệu-đầu-vào" class="heading unnumbered">Điều kiện/Dữ liệu đầu vào</p></th>
<th><p id="kết-quả-mong-đợi" class="heading unnumbered">Kết quả mong đợi</p></th>
<th><p id="trạng-thái-1" class="heading unnumbered">Trạng thái</p></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><p id="section-9" class="heading unnumbered">1</p></td>
<td><p id="ai-camera-coach-cho-squat" class="heading unnumbered">AI Camera Coach cho Squat</p></td>
<td><p id="thiết-bị-android-đủ-sáng-toàn-thân-trong-khung-hình" class="heading unnumbered">Thiết bị Android, đủ sáng, toàn thân trong khung hình</p></td>
<td><p id="đếm-đúng-chu-kỳ-squat-không-tính-nửa-lần-lặp" class="heading unnumbered">Đếm đúng chu kỳ Squat; không tính nửa lần lặp</p></td>
<td><p id="pass-4" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="even">
<td><p id="section-10" class="heading unnumbered">2</p></td>
<td><p id="từ-chối-quyền-camera" class="heading unnumbered">Từ chối quyền camera</p></td>
<td><p id="chọn-deny-khi-ứng-dụng-yêu-cầu-quyền-camera" class="heading unnumbered">Chọn Deny khi ứng dụng yêu cầu quyền camera</p></td>
<td><p id="chuyển-về-guided-buổi-tập-không-bị-chặn" class="heading unnumbered">Chuyển về Guided; buổi tập không bị chặn</p></td>
<td><p id="pass-5" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="odd">
<td><p id="section-11" class="heading unnumbered">3</p></td>
<td><p id="thông-báo-tts-và-deep-link" class="heading unnumbered">Thông báo, TTS và deep link</p></td>
<td><p id="ứng-dụng-ở-nền-hoặc-bị-đóng-có-lịch-tập-hợp-lệ" class="heading unnumbered">Ứng dụng ở nền hoặc bị đóng; có lịch tập hợp lệ</p></td>
<td><p id="nhắc-đúng-buổi-tập-mở-đúng-màn-hình-lỗi-không-làm-đổi-trạng-thái" class="heading unnumbered">Nhắc đúng buổi tập; mở đúng màn hình; lỗi không làm đổi trạng thái</p></td>
<td><p id="pass-6" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="even">
<td><p id="section-12" class="heading unnumbered">4</p></td>
<td><p id="khôi-phục-sau-process-death" class="heading unnumbered">Khôi phục sau process death</p></td>
<td><p id="đóng-ứng-dụng-ở-pha-working-hoặc-resting" class="heading unnumbered">Đóng ứng dụng ở pha working hoặc resting</p></td>
<td><p id="khôi-phục-đúng-pha-con-trỏ-và-thời-gian-còn-lại" class="heading unnumbered">Khôi phục đúng pha, con trỏ và thời gian còn lại</p></td>
<td><p id="pass-7" class="heading unnumbered">PASS</p></td>
</tr>
<tr class="odd">
<td><p id="section-13" class="heading unnumbered">5</p></td>
<td><p id="phân-tách-dữ-liệu-theo-uid" class="heading unnumbered">Phân tách dữ liệu theo UID</p></td>
<td><p id="hai-tài-khoản-và-firebase-emulator" class="heading unnumbered">Hai tài khoản và Firebase Emulator</p></td>
<td><p id="không-đọc-hoặc-ghi-chéo-dữ-liệu-giữa-hai-uid" class="heading unnumbered">Không đọc hoặc ghi chéo dữ liệu giữa hai UID</p></td>
<td><p id="pass-8" class="heading unnumbered">PASS</p></td>
</tr>
</tbody>
</table>


########### PHẦN 7: MINH CHỨNG PHÁT TRIỂN VÀ TRUNG THỰC HỌC THUẬT

## 7.1 Thống kê repository

| **Thuộc tính**       | **Giá trị**                                                                         |
|----------------------|-------------------------------------------------------------------------------------|
| Repository           | acevitdz/FitTrack - public                                                          |
| Ngôn ngữ chính       | Dart                                                                                |
| Nhánh mặc định       | main                                                                                |
| Tổng commit quan sát | 48                                                                                  |
| Pull Request         | 4 PR, đều đã đóng/merge                                                             |
| Release/APK          | <https://github.com/acevitdz/FitTrack/releases/download/v1.0.0/FitTrack-v1.0.0.apk> |

## 7.2 Pull Request và commit đại diện

| **PR** | **Tiêu đề**                                                         | **Tài khoản** | **Phạm vi**              | **Trạng thái** |
|--------|---------------------------------------------------------------------|---------------|--------------------------|----------------|
| \#1    | Minh thang                                                          | 2imthang      | Model/catalog ban đầu    | Merged         |
| \#2    | Add data validation tests for Exercise, Program models and catalogs | 2imthang      | Kiểm tra dữ liệu         | Merged         |
| \#3    | chore: sync main into le-tien                                       | Letienhai1508 | Đồng bộ nhánh            | Merged         |
| \#4    | Integrate all features and finalize application                     | acevitdz      | Tích hợp FT-01 đến FT-14 | Merged         |

| **SHA** | **Loại**             | **Nội dung**                                   |
|---------|----------------------|------------------------------------------------|
| c756db8 | merge                | Merge PR \#4, chốt tích hợp ứng dụng           |
| 802d137 | fix(integration)     | Finalize complete application source           |
| 2a3b7d3 | feat(progress)       | Reports, streaks, muscle balance, achievements |
| cd3e780 | feat(body-metrics)   | Height, weight, BMI và history chart           |
| 63aea10 | test(validation)     | Catalog và program data validation             |
| f2ba9c9 | feat(exercises)      | Searchable/filterable exercise library         |
| 60a844f | feat(reminders)      | Workout notifications và voice coach           |
| 8b1f239 | feat(completion)     | Idempotent completion và summary               |
| 1a8e7d2 | feat(active-workout) | Guided và camera workout execution             |
| 1b9ffd8 | feat(enrollment)     | Version pinning và workout occurrences         |

########### PHẦN 8: TỔNG KẾT VÀ HƯỚNG PHÁT TRIỂN

## 8.1 Kết quả đạt được

29. Xây dựng luồng từ đăng nhập, onboarding, ghép chương trình, tạo lịch đến hoàn thành workout và xem tiến độ.

30. Áp dụng version pinning và snapshot để lịch sử không bị thay đổi bởi catalog mới.

31. Thiết kế Active Workout bằng state machine có checkpoint, pause/resume, timer theo timestamp và idempotent completion.

32. Cung cấp Guided Confirmation đa nền tảng và MVP AI Camera Coach cho squat trên Android với fallback an toàn.

33. Tách workout streak và Body Metrics streak; hỗ trợ biểu đồ, thành tích, thư viện chỉ đọc và dữ liệu legacy.

34. Thiết lập Firestore/Storage Rules theo UID và cấm user app ghi catalog; hỗ trợ local cache khi Firebase không sẵn sàng.

## 8.2 Hạn chế hiện tại

35. Google/Facebook login mới là nút thông báo chưa hỗ trợ.

36. AI Camera Coach chỉ áp dụng cho Squat trên Android; chưa có QA thiết bị thật trong repository.

37. Xuất dữ liệu và xóa tài khoản chỉ tạo request, chưa có backend worker xử lý hoàn chỉnh.

38. Chưa có durable sync queue, conflict resolution, iOS, wearable, Health Connect hoặc social/live coach.

39. Đã phát hành GitHub Release v1.0.0 và cung cấp APK cài đặt. Repository hiện chưa công bố license và báo cáo chưa có log CI để xác minh quy trình phát hành tự động.


## 8.3 Định hướng phát triển

| **Mức**   | **Nội dung**                                                                                  |
|-----------|-----------------------------------------------------------------------------------------------|
| Ưu tiên 1 | Thiết lập CI chạy format/analyze/test và lưu artifact; bổ sung Firebase Emulator test         |
| Ưu tiên 2 | QA Android camera, TTS, notification, background, process death và kiểm tra privacy network   |
| Ưu tiên 3 | Xây durable sync queue, retry policy và conflict resolution theo UID/version                  |
| Ưu tiên 4 | Hoàn thiện backend export/deletion; duy trì quy trình phát hành APK kèm checksum và changelog |
| Ưu tiên 5 | Mở rộng Camera Coach sau khi có bộ dữ liệu kiểm thử, tiêu chí an toàn và consent phù hợp      |
| Ưu tiên 6 | Đánh giá iOS, accessibility, hiệu năng, pin và hỗ trợ thiết bị rộng hơn                       |

**ĐẠI DIỆN NHÓM 04 XÁC NHẬN**

*(Ký và ghi rõ họ tên)*

Lê Tiến Hải Vương Minh Thắng Võ Việt Anh
