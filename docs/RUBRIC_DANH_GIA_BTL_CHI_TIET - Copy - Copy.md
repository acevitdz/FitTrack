# BỘ RUBRIC ĐÁNH GIÁ BẢO VỆ BTL OFFLINE (BẢO VỆ TRỰC TIẾP TẠI PHÒNG MÁY)
## Học phần: CSE441 - Phát triển ứng dụng di động (Flutter)
**Hình thức thi:** Bảo vệ Trực tiếp Offline (In-Person Defense) | **Thang điểm:** 100 điểm | **Tiêu chuẩn:** Gọn gàng - Chặt chẽ - Chống Học vẹt.

---

## ⛔ 3 QUY TẮC "RED FLAGS" KHI BẢO VỆ OFFLINE

| Vi phạm Kỷ luật | Hình thức Xử lý |
|:---|:---:|
| **1. Thất bại Live Code tại bàn thi:** Không sửa được 1 chi tiết code ngẫu nhiên khi GV yêu cầu Live Edit + Hot Reload, hoặc không giải thích được code nộp. | **0 ĐIỂM NGAY LẬP TỨC** |
| **2. Lỗi Biên dịch / App không chạy được:** Dự án bị lỗi đỏ không thể `flutter run` hoặc `flutter analyze` lỗi đỏ nghiêm trọng trên máy thi. | **TRỪ 50% TỔNG ĐIỂM** |
| **3. Không có minh chứng Git đóng góp:** Lịch sử Git log chỉ có 1 người commit, thành viên khác 0 commit và không giải thích được code. | **0 ĐIỂM THÀNH VIÊN KHÔNG COMMIT** |

---

## 📊 BẢNG CHẤM ĐIỂM BẢO VỆ OFFLINE (100 ĐIỂM)

| STT | Hạng mục Đánh giá | Trọng số | Tiêu chuẩn Kiểm tra Trực tiếp tại Bàn thi | Điểm đạt |
|:---:|:---|:---:|:---|:---:|
| **1** | **Kiến trúc & Clean Code** | **25đ** | • Chia đúng 3 tầng (UI, Logic, Data).<br>• Lệnh `flutter analyze` 0 warnings/errors trên máy thi.<br>• Gọi `dispose()` 100% Controllers. | /25đ |
| **2** | **Quản lý Trạng thái & Dữ liệu** | **25đ** | • Dùng Riverpod / Bloc / Provider (không lạm dụng `setState`).<br>• Kết nối Firestore / API / SQLite có Loading & Error state.<br>• Form Validation chặt chẽ (Regex email/phone). | /25đ |
| **3** | **Giao diện UI/UX & Responsive** | **20đ** | • Giao diện chuẩn Material 3 mượt mà.<br>• Không dính vạch sọc vàng đen (`RenderFlex overflow`).<br>• Bàn phím ảo nhô lên không che khuất ô nhập liệu. | /20đ |
| **4** | **Kiểm thử & Lịch sử Git** | **15đ** | • Chạy `flutter test` tại chỗ có 2-3 Unit Tests PASS.<br>• Mở `git log` kiểm tra commits phân bổ đều các thành viên.<br>• Commit message chuẩn (`feat:`, `fix:`). | /15đ |
| **5** | **Bảo vệ Offline & Live Code** | **15đ** | • **Demo 3 phút:** Thao tác mượt mà các luồng app trên Emulator.<br>• **Live Code 2 phút:** Sửa 1 chi tiết ngẫu nhiên + Hot Reload (`Ctrl+S`) chạy mượt ngay trước mặt GV.<br>• Trực tiếp trả lời tốt câu hỏi phản biện của GV. | /15đ |
| **TỔNG** | **ĐIỂM TỔNG CỘNG** | **100đ** | **Tổng điểm 5 hạng mục trừ Điểm vi phạm (nếu có)** | **/100đ** |

---

## 📝 PHIẾU CHẤM BẢO VỆ OFFLINE DÀNH CHO GIẢNG VIÊN (QUICK OFFLINE GRADING SHEET)

* **Tên Đề tài / Mã BTL:** ....................................................................................
* **Nhóm Sinh viên:** ........................................... **Phòng thi:** ............................

| STT | Mã Sinh Viên | Họ và Tên | Điểm Chấm (100đ) | Kết quả Live Code | Chữ ký Sinh viên |
|:---:|:---:|:---|:---:|:---:|:---:|
| 1 | .................... | .................................................... | ......... / 100đ | [ ] Đạt  [ ] Không | |
| 2 | .................... | .................................................... | ......... / 100đ | [ ] Đạt  [ ] Không | |
| 3 | .................... | .................................................... | ......... / 100đ | [ ] Đạt  [ ] Không | |

**Nhận xét nhanh của Giảng viên Chấm:**  
...................................................................................................................................................................  
...................................................................................................................................................................  

**Chữ ký Giảng viên Chấm:** .....................................................
