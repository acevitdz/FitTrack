# 32 lộ trình tập luyện từ catalog Firebase

Ngày thiết kế: 31/07/2026  
Ngày cập nhật đặc tả thực thi: 05/08/2026  
Firebase project: `fittrack-cse441-6c062`  
Nguồn bài tập runtime: collection `exercises` trên Firestore

## 1. Phạm vi và ma trận lộ trình

Tài liệu này sử dụng duy nhất 163 bài thỏa cả ba điều kiện:

- `catalogStatus: published`;
- `isActive: true`;
- `isLibraryVisible` không bằng `false`.

32 lộ trình được tạo theo công thức:

> 4 mục tiêu × 2 giới tính × 2 mức kinh nghiệm × 2 môi trường = 32 lộ trình.

| Trục lựa chọn | Các lựa chọn |
|---|---|
| Mục tiêu | Giảm mỡ; Tăng cơ; Tăng sức mạnh; Khỏe và dẻo dai |
| Hồ sơ giới tính | Nam; Nữ |
| Kinh nghiệm | Mới bắt đầu; Đã tập |
| Môi trường | Tại nhà; Phòng tập |

Nhãn Nam/Nữ chỉ dùng để thay đổi trọng tâm và trải nghiệm gợi ý trong sản phẩm, không khóa bài tập theo giới. Người dùng có thể chọn lộ trình khác nếu phù hợp sở thích, khả năng và điều kiện tập hơn.

## 2. Quy ước áp dụng chung

### 2.1. Thời lượng lộ trình

- Nhóm **mới bắt đầu**: 6 tuần, ưu tiên làm quen kỹ thuật và hình thành thói quen tập luyện.
- Nhóm **đã tập**: 8 tuần, ưu tiên tăng dần khối lượng tập luyện (Progressive Overload) nhưng không hướng đến mức tối đa.

---

### 2.2. Quy ước bài tập

- Ký hiệu `3×30 giây`: 3 hiệp, mỗi hiệp thực hiện trong 30 giây.
- Ký hiệu `3×30 giây/bên`: 3 hiệp, mỗi hiệp thực hiện 30 giây cho từng bên.
- Với target `/bên`, bên trái và bên phải là hai segment trong cùng một hiệp; chỉ hoàn thành hiệp sau khi cả hai segment kết thúc.
- Ký hiệu `3×10`: 3 hiệp, 10 lần; chỉ dùng cho bài kháng lực có dụng cụ.
- Ký hiệu `3×10/bên`: 3 hiệp, 10 lần mỗi bên; chỉ dùng cho bài kháng lực có dụng cụ.
- Trong tài liệu này, `Không dụng cụ`, `bodyweight` và `body weight` đều được hiểu là không có dụng cụ.
- Thảm tập là phụ kiện tùy chọn, không làm một bài bodyweight trở thành bài có dụng cụ.
- Xà đơn, ghế/bục, dây kháng lực, dây nhảy, tạ, kettlebell, máy tập và máy cáp được xem là dụng cụ.
- Mỗi buổi đều bắt đầu bằng 5–8 phút khởi động và kết thúc bằng khoảng 5 phút hạ nhịp.

---

### 2.3. Progressive Overload (Tăng tải theo tuần)

Tất cả lộ trình đều áp dụng tăng tải có kiểm soát. Tuần sau chỉ khó hơn khi người dùng đạt điều kiện tiến cấp ở tuần trước; nếu chưa đạt thì giữ nguyên hoặc giảm một bước theo Mục 14.

- Bài `timer` ngắn (tối đa 90 giây): một bước tiến cấp bằng tăng 5 giây mỗi hiệp.
- Bài cardio liên tục trên 90 giây: một bước tiến cấp bằng tăng 60 giây mỗi hiệp.
- Bài `repetition`: một bước tiến cấp bằng tăng 1 lần trong mỗi hiệp.
- Không tăng đồng thời thời lượng, số hiệp và tải trong cùng một tuần.
- Chỉ thêm một hiệp ở tuần được chỉ định: tuần 4 của người mới là volume step; Peak Week của người đã tập chỉ thêm hiệp khi mục tiêu thời gian/số lần đã đạt trần chu kỳ.
- Chỉ tăng khi tuần trước đạt `completionRate >= 90%`, không có hiệp bỏ qua vì đau/khó chịu và không có cờ an toàn.
- Mọi quyết định tăng, giữ, giảm hoặc deload phải được tính trước khi tạo tuần mới và được lưu để kiểm tra lại.

#### Đối với nhóm Mới bắt đầu (6 tuần)

| Tuần | Mức độ |
|------|---------|
| Tuần 1 | Baseline đã biên soạn trong lộ trình |
| Tuần 2 | Nếu đủ điều kiện: timer +5 giây/hiệp; repetition +1 lần/hiệp |
| Tuần 3 | Nếu tiếp tục đủ điều kiện: thêm 1 bước tiến cấp so với tuần 2 |
| Tuần 4 | Nếu đủ điều kiện: thêm 1 hiệp; nếu biến thể tần suất đã tăng hiệp ở tuần này thì không tăng thêm biến khác |
| Tuần 5 | Nếu đủ điều kiện: giữ số hiệp tuần 4 và tăng thêm 1 bước thời gian/số lần |
| Tuần 6 | Challenge Week: nếu đủ điều kiện, tăng thêm 1 bước; không vượt trần của chu kỳ và không tập đến thất bại |

#### Đối với nhóm Đã tập (8 tuần)

| Tuần | Mức độ |
|------|---------|
| Tuần 1 | Baseline đã biên soạn trong lộ trình |
| Tuần 2 | Nếu đủ điều kiện: timer +5 giây/hiệp; repetition +1 lần/hiệp |
| Tuần 3 | Nếu tiếp tục đủ điều kiện: thêm 1 bước tiến cấp so với tuần 2 |
| Tuần 4 | Deload bắt buộc: giảm 25–30% planned volume so với tuần 3 |
| Tuần 5 | Nếu tuần 3 đủ điều kiện và không có cờ an toàn: quay lại mức tuần 3 rồi cộng 1 bước tiến cấp |
| Tuần 6 | Nếu đủ điều kiện: thêm 1 bước tiến cấp so với tuần 5 |
| Tuần 7 | Peak Week: giữ target ở trần chu kỳ và có thể thêm 1 hiệp nếu chưa tăng biến khác |
| Tuần 8 | Deload bắt buộc: giảm 25–30% planned volume so với tuần 7 và đánh giá chu kỳ |

---

### 2.4. Quy tắc lựa chọn chế độ thực hiện

Mỗi prescription phải có `executionMode` rõ ràng. Ứng dụng sử dụng trường này làm nguồn quyết định chính, không suy luận lại trong lúc buổi tập đang chạy.

#### 1. Time-based Exercise

Bắt buộc dùng `timer` cho:

- Tất cả bài không dụng cụ/bodyweight, kể cả Squat không tạ, Push-up, Lunge, Bridge, bài bụng và các biến thể tương tự.
- Bài giữ tư thế, giãn cơ và mobility.
- Bài cardio/conditioning, kể cả khi có dụng cụ: Jump Rope, Treadmill, Cycling, Elliptical và Stairmaster.

Đặc điểm:

- Hiển thị đồng hồ đếm ngược.
- Mục tiêu được lưu bằng giây.
- Khi thời gian về 0, ứng dụng tự hoàn thành hiệp và chuyển sang nghỉ hoặc bài tiếp theo.
- Phát countdown ngắn trước khi bắt đầu nhưng không đọc tên bài.

```
executionMode: timer
cueMode: countdown
targetType: durationSeconds
```

#### 2. Repetition-based Exercise

Chỉ dùng `repetition` cho bài kháng lực có dụng cụ và thực hiện theo số lần, ví dụ:

- Deadlift, Barbell Squat và Bench Press.
- Goblet Squat, Dumbbell Curl và Shoulder Press.
- Cable Row, Lat Pulldown và các bài máy kháng lực.
- Pull-up/Chin-up vì cần xà; Bench Dip vì cần ghế/bục.
- Các bài với dây kháng lực.

Bài có dụng cụ nhưng thuộc cardio, giữ tư thế hoặc giãn cơ vẫn dùng `timer`; vì vậy “có dụng cụ” là điều kiện cần, không phải điều kiện đủ để dùng repetition.

Đặc điểm:

- Hiển thị mục tiêu và bộ đếm `đã hoàn thành / mục tiêu`.
- Voice Cue phát nhịp “1–2” cho từng lần.
- Sau khi hoàn thành pha 2, bộ đếm tăng đúng 1.
- Khi đạt mục tiêu, ứng dụng tự hoàn thành hiệp.

```
executionMode: repetition
cueMode: voice
targetType: repetitions
```

---

### 2.5. Quy tắc Voice Cue và bộ đếm số lần

Voice Cue chỉ dùng khi `executionMode = repetition`.

Một chu kỳ mặc định:

```text
Voice “1” → thực hiện pha 1 (nâng/đẩy/kéo)
Giữ nếu bài có tempo hold
Voice “2” → thực hiện pha 2 (hạ/trả về)
Hoàn thành pha 2 → completedReps += 1
```

Quy tắc bắt buộc:

- Voice “1” và “2” là nhịp pha, không phải số thứ tự lần lặp.
- Số lần được hiển thị riêng dưới dạng `Lần 3/10`; không đọc “3” thay cho cue “1”.
- `completedReps` chỉ tăng sau khi pha 2 hoàn tất.
- Khi `completedReps == targetReps`, hiệp tự kết thúc.
- Nếu mục tiêu là một khoảng, ví dụ 6–8 lần, hệ thống tự kết thúc ở mức tối đa 8; nút “Hoàn thành sớm” chỉ bật từ mức tối thiểu 6.
- Ở Guided Mode không camera, đây là số lần theo nhịp đã phát, không phải xác nhận người dùng thực sự hoàn thành động tác.
- Khi tạm dừng, scheduler, Voice Cue và bộ đếm đều phải dừng.
- Nhãn pha được biên soạn theo từng bài: pha 1 có thể là Nâng/Đẩy/Kéo; pha 2 có thể là Hạ/Trả/Duỗi.

Tempo mặc định:

| Giai đoạn | Thời gian |
|-----------|-----------|
| Pha 1 | 2 giây |
| Giữ | 1 giây |
| Pha 2 | 2 giây |

---

### 2.6. Countdown và quy tắc âm thanh trước hiệp

Tên bài chỉ hiển thị trên màn hình trong giai đoạn chuẩn bị; ứng dụng **không đọc tên bài trước countdown**.

Trình tự âm thanh bắt buộc:

```text
Hiển thị tên bài và số hiệp trên UI
→ giữ im lặng cho đến mốc 3 giây
→ phát “3”
→ phát “2”
→ phát “1”
→ tại mốc 0 phát âm báo ngắn
→ bắt đầu timer hoặc Voice Cue của bài
```

- Trước khi phát “3”, phải hủy/flush câu TTS cũ để tên bài hoặc thông báo nghỉ không chồng lên countdown.
- Không phát câu dạng “Chuẩn bị Squat, hiệp 1...” bằng giọng nói.
- Nếu thời gian chuẩn bị lớn hơn 3 giây, phần thời gian trước mốc 3 giây chỉ hiển thị bằng hình ảnh.
- Sau âm báo mốc 0, chừa một khoảng ngắn để cue “1” đầu tiên của bài repetition không chồng lên số “1” của countdown.
- Khi ứng dụng bị đưa xuống nền hoặc người dùng bấm tạm dừng, countdown phải dừng và không được tự chuyển bài.

---

### 2.7. Nghỉ và tự động chuyển trạng thái

Thời gian nghỉ mặc định:

- Giảm mỡ: 30–60 giây.
- Tăng cơ: 60–90 giây.
- Tăng sức mạnh: 2–3 phút ở các bài chính.
- Khỏe và dẻo dai: 30–60 giây.

Luồng chuẩn:

```text
preparing
→ working
→ switchingSide (chỉ với target /bên và còn bên thứ hai)
→ setCompleted
→ resting (nếu thời gian nghỉ > 0)
→ preparing của hiệp/bài kế tiếp
→ working
→ ...
→ finishing
→ completed
```

Quy tắc chuyển:

1. Timer không `/bên` về 0 hoặc repetition hoàn thành pha 2 của lượt cuối thì hiệp tự hoàn thành.
2. Với timer `/bên`, hết bên thứ nhất thì chuyển sang `switchingSide`, hiển thị “Đổi bên”, phát countdown “3–2–1” nhưng không đọc lại tên bài; hết bên thứ hai mới hoàn thành hiệp.
3. Nếu còn hiệp của cùng bài, dùng `restBetweenSetsSeconds`.
4. Nếu vừa xong hiệp cuối và còn bài tiếp theo, dùng `transitionAfterExerciseSeconds`.
5. Hết nghỉ, ứng dụng tự chuyển sang preparation và phát countdown “3–2–1”; không đọc tên bài.
6. Nếu thời gian nghỉ bằng 0, chuyển thẳng sang preparation.
7. Nếu vừa xong bài cuối của buổi, chuyển sang finishing, lưu kết quả và mở tổng kết.
8. Khi pause hoặc chạy nền, mọi deadline được đóng băng; chỉ tiếp tục sau khi người dùng quay lại và resume.
9. Luôn có nút Tạm dừng, Bỏ qua hiệp và Kết thúc buổi để bảo đảm an toàn.

---

### 2.8. An toàn

Người tập cần dừng buổi tập nếu xuất hiện một trong các dấu hiệu sau:

- Đau sắc bất thường.
- Đau ngực.
- Chóng mặt.
- Khó thở bất thường.
- Có bất kỳ triệu chứng nào cần được đánh giá y tế.

Các lộ trình trong tài liệu này được thiết kế dành cho người trưởng thành khỏe mạnh và không thay thế cho hướng dẫn của bác sĩ hoặc huấn luyện viên chuyên môn.

---

Khung thiết kế ưu tiên tính nhất quán, khả năng mở rộng dữ liệu và nguyên tắc Progressive Overload nhằm đảm bảo người dùng tăng dần khối lượng tập luyện theo từng tuần trong khi vẫn duy trì kỹ thuật đúng và an toàn.

Khung thiết kế ưu tiên tính nhất quán và mức tải có thể duy trì, phù hợp với thông điệp của [ACSM 2026 Resistance Training Guidelines](https://acsm.org/resistance-training-guidelines-update-2026/) và khuyến nghị hoạt động thể chất tổng quát của [WHO](https://www.who.int/publications/i/item/9789240014886).

---

## 3. Nhóm mục tiêu: Giảm mỡ

### 01. GM-NAM-MOI-NHA — Nam · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 30–40 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Toàn thân nền tảng | Squat không tạ [`squat`] 3×35 giây; Chống đẩy [`fedb_Pushups`] 3×25 giây; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 3×30 giây/bên; Dead Bug [`dead-bug`] 3×30 giây/bên; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 6×30 giây |
| B | Chân, ngực và tim mạch | Split Squat không tạ [`fedb_Bodyweight_Squat`] 3×30 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 3×30 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×40 giây; Đạp xe trên không [`fedb_Air_Bike`] 3×35 giây; Nhảy dây [`nhay-day`] 8×45 giây |
| C | Circuit toàn thân | Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 3×30 giây/bên; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 3×10; Nhón gót không tạ [`nhon-got-khong-ta`] 3×40 giây; Gập bụng ngược [`fedb_Reverse_Crunch`] 3×35 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 6×30 giây |

> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: 30–60 giây theo Mục 2.7.

### 02. GM-NAM-MOI-GYM — Nam · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 40–50 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Máy toàn thân | Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 10 phút; Đạp chân trên máy [`fedb_Leg_Press`] 3×12; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 3×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 3×10; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 3×12 |
| B | Chân và vai | Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 10 phút; Goblet squat [`fedb_Goblet_Squat`] 3×10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 3×10; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 3×10; Kéo cáp tay sau [`fedb_Triceps_Pushdown`] 3×12 |
| C | Circuit có kiểm soát | Tập máy elliptical [`fedb_Elliptical_Trainer`] 10 phút; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 3×12; Đẩy ngực trên máy [`day-nguc-tren-may`] 3×12; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 3×12/bên; Cuốn cáp đứng [`cuon-cap-dung`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: 30–60 giây theo Mục 2.7.

### 03. GM-NAM-DATAP-NHA — Nam · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Circuit sức mạnh | Squat nhảy [`squat-nhay`] 4×25 giây; Chống đẩy chân cao [`chong-day-chan-cao`] 4×30 giây; Hít xà tay sấp [`fedb_Pullups`] 4×6–8; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×35 giây/bên; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×35 giây/bên |
| B | Kéo, tay sau và thân giữa | Hít xà tay ngửa [`fedb_Chin-Up`] 4×6–8; Chống đẩy tay hẹp [`chong-day-tay-hep-diamond-push-up`] 4×30 giây; Nâng hông một chân [`nang-hong-mot-chan`] 4×30 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 4×35 giây/bên; Nâng chân nằm [`nang-chan-nam-lying-leg-raise`] 4×35 giây |
| C | Công suất toàn thân | Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×35 giây/bên; Chống đẩy trồng chuối [`fedb_Handstand_Push-Ups`] 4×20 giây; Kéo xà đơn nắm rộng [`keo-xa-don-nam-rong`] 4×6; Gập bụng chữ V [`fedb_Jackknife_Sit-Up`] 4×30 giây; Nhảy dây [`nhay-day`] 10×60 giây |
| D | Conditioning | Squat không tạ [`squat`] 4×40 giây; Chống đẩy [`fedb_Pushups`] 4×35 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×35 giây/bên; Đạp xe trên không [`fedb_Air_Bike`] 4×45 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 8×30 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)** theo Mục 2.3.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy định chung.

### 04. GM-NAM-DATAP-GYM — Nam · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 50–60 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân và đẩy | Squat tạ đòn sau gáy [`squat-ta-don-sau-gay`] 4×8; Đẩy ngực tạ đòn trên ghế phẳng [`day-nguc-ta-don-tren-ghe-phang`] 4×8; Chèo tạ đòn [`cheo-ta-don`] 4×10; Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 12 phút |
| B | Kéo và thân giữa | Deadlift với đòn tạ [`deadlift`] 4×6; Đẩy vai tạ đòn đứng [`day-vai-ta-don-dung`] 4×8; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×10; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 4×12; Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 12 phút |
| C | Toàn thân | Squat tạ đòn trước [`squat-ta-don-truoc`] 4×8; Đẩy ngực tạ đơn ghế nghiêng [`day-nguc-ta-don-ghe-nghieng-2`] 4×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×10; Kéo cáp tay sau [`fedb_Triceps_Pushdown`] 3×12; Tập máy elliptical [`fedb_Elliptical_Trainer`] 12 phút |
| D | Circuit tải vừa | Vung tạ ấm một tay [`fedb_One-Arm_Kettlebell_Swings`] 4×12/bên; Bước lên bục tạ đơn [`buoc-len-buc-ta-don`] 4×10/bên; Kéo cáp một tay [`keo-cap-mot-tay`] 4×10/bên; Cuốn búa luân phiên [`fedb_Alternate_Hammer_Curl`] 3×12; Leo cầu thang trên máy [`fedb_Stairmaster`] 10 phút |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)** theo Mục 2.3.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy định chung.

### 05. GM-NU-MOI-NHA — Nữ · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 30–40 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân, mông và thân giữa | Squat không tạ [`squat`] 3×35 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×40 giây; Chống đẩy [`fedb_Pushups`] 3×25 giây; Dead Bug [`dead-bug`] 3×30 giây/bên; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 6×25 giây |
| B | Circuit nhịp vừa | Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 3×30 giây/bên; Split Squat không tạ [`fedb_Bodyweight_Squat`] 3×30 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 3×30 giây; Chạm gót luân phiên [`fedb_Alternate_Heel_Touchers`] 3×35 giây; Nhảy dây [`nhay-day`] 8×40 giây |
| C | Toàn thân | Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 3×30 giây/bên; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×40 giây; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 3×10; Gập bụng ngược [`fedb_Reverse_Crunch`] 3×35 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 6×25 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: 30–60 giây.

### 06. GM-NU-MOI-GYM — Nữ · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 40–50 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân và thân trên | Tập máy elliptical [`fedb_Elliptical_Trainer`] 10 phút; Đạp chân trên máy [`fedb_Leg_Press`] 3×12; Đạp đùi trên máy Hip Abduction [`dap-dui-tren-may-hip-abduction`] 3×12; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 3×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 3×10 |
| B | Chuỗi sau và vai | Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 10 phút; Goblet squat [`fedb_Goblet_Squat`] 3×10; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 3×12; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 3×10; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 3×12 |
| C | Máy toàn thân | Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 10 phút; Duỗi chân trên máy [`duoi-chan-tren-may-leg-extension`] 3×12; Gập gối trên máy nằm [`gap-goi-tren-may-nam`] 3×12; Đẩy ngực trên máy [`day-nguc-tren-may`] 3×12; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 3×10 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: 30–60 giây.
### 07. GM-NU-DATAP-NHA — Nữ · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân, mông và core | Squat nhảy [`squat-nhay`] 4×25 giây; Nâng hông một chân [`nang-hong-mot-chan`] 4×35 giây/bên; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×35 giây/bên; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×35 giây/bên; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 8×30 giây |
| B | Thân trên và tim mạch | Chống đẩy chân cao [`chong-day-chan-cao`] 4×30 giây; Hít xà tay ngửa [`fedb_Chin-Up`] 4×6; Chống đẩy tay hẹp [`chong-day-tay-hep-diamond-push-up`] 4×30 giây; Nâng chân nằm [`nang-chan-nam-lying-leg-raise`] 4×35 giây; Nhảy dây [`nhay-day`] 10×50 giây |
| C | Chân đơn bên | Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×35 giây/bên; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×35 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 4×40 giây/bên; Xoay người Nga [`xoay-nguoi-nga-russian-twist`] 4×35 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 8×30 giây |
| D | Circuit toàn thân | Squat không tạ [`squat`] 4×40 giây; Chống đẩy [`fedb_Pushups`] 4×35 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 4×40 giây; Đạp xe trên không [`fedb_Air_Bike`] 4×45 giây; Nhảy dây [`nhay-day`] 10×50 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload.

### 08. GM-NU-DATAP-GYM — Nữ · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 50–60 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Mông, chân và thân trên | Nâng hông tạ đòn [`nang-hong-ta-don-hip-thrust`] 4×10; Squat Bulgarian một chân [`squat-bulgarian-mot-chan`] 4×8/bên; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 4×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×10; Tập máy elliptical [`fedb_Elliptical_Trainer`] 12 phút |
| B | Chuỗi sau và vai | Deadlift Romania với tạ đòn [`fedb_Romanian_Deadlift`] 4×8; Đạp chân trên máy [`fedb_Leg_Press`] 4×12; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×10; Nâng tạ đơn sang ngang [`nang-ta-don-sang-ngang`] 3×12; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 4×12 |
| C | Chân trước và ngực | Squat tạ đòn trước [`squat-ta-don-truoc`] 4×8; Đá chân sau trên máy cáp [`da-chan-sau-tren-may-cap`] 4×12/bên; Đẩy ngực tạ đơn ghế nghiêng [`day-nguc-ta-don-ghe-nghieng-2`] 4×10; Kéo cáp một tay [`keo-cap-mot-tay`] 4×10/bên; Leo cầu thang trên máy [`fedb_Stairmaster`] 10 phút |
| D | Circuit máy | Squat chân rộng Sumo Squat [`squat-chan-rong-sumo-squat`] 4×30 giây; Gập gối trên máy ngồi [`gap-goi-tren-may-ngoi`] 4×12; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 4×10; Duỗi tay sau bằng cáp dây thừng [`duoi-tay-sau-bang-cap-day-thung`] 3×12; Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 12 phút |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload.
---

## 4. Nhóm mục tiêu: Tăng cơ

### 09. TC-NAM-MOI-NHA — Nam · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Ngực và chân | Chống đẩy [`fedb_Pushups`] 3×25 giây–12; Squat không tạ [`squat`] 3×35 giây–15; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×40 giây; Dead Bug [`dead-bug`] 3×30 giây/bên; Nhón gót không tạ [`nhon-got-khong-ta`] 3×40 giây |
| B | Lưng và chân đơn | Hít xà tay ngửa [`fedb_Chin-Up`] 3×4–8; Split Squat không tạ [`fedb_Bodyweight_Squat`] 3×30 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 3×30 giây; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 3×10; Gập bụng cơ bản [`fedb_Crunches`] 3×35 giây |
| C | Toàn thân | Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 3×30 giây/bên; Chống đẩy [`fedb_Pushups`] 3×30 giây; Hít xà tay sấp [`fedb_Pullups`] 3×4–8; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×40 giây; Gập bụng ngược [`fedb_Reverse_Crunch`] 3×35 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **60–90 giây** theo Mục 2.7.
> - Chỉ tăng số lần lặp hoặc số hiệp khi hoàn thành đúng kỹ thuật ở tuần trước.

### 10. TC-NAM-MOI-GYM — Nam · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 45–55 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Toàn thân A | Goblet squat [`fedb_Goblet_Squat`] 3×10; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 3×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 3×10; Gập gối trên máy nằm [`gap-goi-tren-may-nam`] 3×12; Cuốn búa luân phiên [`fedb_Alternate_Hammer_Curl`] 3×12 |
| B | Toàn thân B | Đạp chân trên máy [`fedb_Leg_Press`] 3×12; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 3×10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 3×10; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 3×12; Kéo cáp tay sau [`fedb_Triceps_Pushdown`] 3×12 |
| C | Toàn thân C | Bước lên bục tạ đơn [`buoc-len-buc-ta-don`] 3×10/bên; Đẩy ngực trên máy [`day-nguc-tren-may`] 3×12; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 3×12/bên; Duỗi chân trên máy [`duoi-chan-tren-may-leg-extension`] 3×12; Nâng tạ đơn sang ngang [`nang-ta-don-sang-ngang`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Không sử dụng đồng hồ đếm trong quá trình thực hiện mỗi lần lặp.
> - Nghỉ giữa các hiệp: **60–90 giây**.

### 11. TC-NAM-DATAP-NHA — Nam · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 40–50 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Đẩy thân trên | Chống đẩy chân cao [`chong-day-chan-cao`] 4×30 giây; Chống đẩy tay rộng [`chong-day-tay-rong`] 4×35 giây; Chống đẩy tay hẹp [`chong-day-tay-hep-diamond-push-up`] 4×30 giây; Chống đẩy trồng chuối [`fedb_Handstand_Push-Ups`] 4×20 giây; Gập bụng chữ V [`fedb_Jackknife_Sit-Up`] 4×30 giây |
| B | Chân | Squat nhảy [`squat-nhay`] 4×25 giây; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×35 giây/bên; Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×35 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 4×35 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 4×40 giây/bên |
| C | Kéo và core | Hít xà tay sấp [`fedb_Pullups`] 4×6–10; Hít xà tay ngửa [`fedb_Chin-Up`] 4×6–10; Kéo xà đơn nắm rộng [`keo-xa-don-nam-rong`] 4×6; Nâng lưng dưới trên ghế [`nang-lung-duoi-tren-ghe-hyperextension`] 4×12; Nâng chân treo xà [`nang-chan-treo-xa-hanging-leg-raise`] 4×8 |
| D | Toàn thân bổ sung | Chống đẩy [`fedb_Pushups`] 4×35 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×35 giây/bên; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 4×12; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 4×40 giây; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×35 giây/bên |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 giảm khoảng 30% tổng khối lượng tập (Deload).
> - Tuần 8 giảm tải và đánh giá kỹ thuật trước khi bắt đầu chu kỳ mới.

### 12. TC-NAM-DATAP-GYM — Nam · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 55–70 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Ngực và tay sau | Đẩy ngực tạ đòn trên ghế phẳng [`day-nguc-ta-don-tren-ghe-phang`] 4×6–10; Đẩy ngực tạ đơn ghế nghiêng [`day-nguc-ta-don-ghe-nghieng-2`] 4×8–12; Ép ngực với cáp [`fedb_Cable_Crossover`] 3×12–15; Đẩy ngực tạ đòn nắm hẹp [`day-nguc-ta-don-nam-hep`] 3×8–10; Duỗi tay sau bằng cáp dây thừng [`duoi-tay-sau-bang-cap-day-thung`] 3×12 |
| B | Lưng và tay trước | Deadlift Romania với tạ đòn [`fedb_Romanian_Deadlift`] 4×8; Chèo tạ đòn [`cheo-ta-don`] 4×8–10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×10; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 3×12/bên; Cuốn tạ đơn ghế nghiêng [`cuon-ta-don-ghe-nghieng`] 3×10 |
| C | Chân | Squat tạ đòn sau gáy [`squat-ta-don-sau-gay`] 4×6–10; Đạp chân trên máy [`fedb_Leg_Press`] 4×10–12; Squat Bulgarian một chân [`squat-bulgarian-mot-chan`] 3×8–10/bên; Gập gối trên máy nằm [`gap-goi-tren-may-nam`] 3×12; Đứng nhón bắp chân trên máy [`fedb_Standing_Calf_Raises`] 4×15 |
| D | Vai và tay | Đẩy vai tạ đòn đứng [`day-vai-ta-don-dung`] 4×6–10; Nâng tạ đơn sang ngang [`nang-ta-don-sang-ngang`] 4×12; Nâng tạ đơn gập người sau vai [`nang-ta-don-gap-nguoi-sau-vai`] 4×12; Cuốn tạ đòn EZ [`cuon-ta-don-ez`] 3×10; Kéo cáp tay sau [`fedb_Triceps_Pushdown`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy tắc chung.
> - Nghỉ giữa các hiệp: **60–90 giây**.

### 13. TC-NU-MOI-NHA — Nữ · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân và mông | Squat không tạ [`squat`] 3×35 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×40 giây; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 3×30 giây/bên; Nhón gót không tạ [`nhon-got-khong-ta`] 3×40 giây; Dead Bug [`dead-bug`] 3×30 giây/bên |
| B | Thân trên | Chống đẩy [`fedb_Pushups`] 3×25 giây–12; Hít xà tay ngửa [`fedb_Chin-Up`] 3×4–8; Chống đẩy tay rộng [`chong-day-tay-rong`] 3×30 giây; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 3×10; Gập bụng ngược [`fedb_Reverse_Crunch`] 3×35 giây |
| C | Chân đơn bên | Split Squat không tạ [`fedb_Bodyweight_Squat`] 3×30 giây/bên; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 3×30 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 3×25 giây/bên; Chống đẩy [`fedb_Pushups`] 3×25 giây; Chạm gót luân phiên [`fedb_Alternate_Heel_Touchers`] 3×35 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **60–90 giây**.
> - Chỉ tăng khối lượng tập khi hoàn thành đúng kỹ thuật.

### 14. TC-NU-MOI-GYM — Nữ · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 45–55 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân và mông | Goblet squat [`fedb_Goblet_Squat`] 3×10; Nâng hông tạ đòn [`nang-hong-ta-don-hip-thrust`] 3×10; Gập gối trên máy ngồi [`gap-goi-tren-may-ngoi`] 3×12; Đạp đùi trên máy Hip Abduction [`dap-dui-tren-may-hip-abduction`] 3×12; Nhón gót ngồi trên máy [`nhon-got-ngoi-tren-may`] 3×12 |
| B | Thân trên | Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 3×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 3×10; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 3×10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 3×10; Duỗi tay sau với tạ đơn [`fedb_Tricep_Dumbbell_Kickback`] 3×12 |
| C | Toàn thân | Đạp chân trên máy [`fedb_Leg_Press`] 3×12; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 3×12; Đẩy ngực trên máy [`day-nguc-tren-may`] 3×12; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 3×12/bên; Cuốn tạ đơn luân phiên [`cuon-ta-don-luan-phien`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **60–90 giây**.

### 15. TC-NU-DATAP-NHA — Nữ · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 40–50 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân trước và mông | Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×35 giây/bên; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×35 giây/bên; Squat nhảy [`squat-nhay`] 4×25 giây; Nâng hông một chân [`nang-hong-mot-chan`] 4×35 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 4×40 giây/bên |
| B | Thân trên | Chống đẩy chân cao [`chong-day-chan-cao`] 4×30 giây; Hít xà tay ngửa [`fedb_Chin-Up`] 4×6–10; Chống đẩy tay hẹp [`chong-day-tay-hep-diamond-push-up`] 4×30 giây; Hít xà tay sấp [`fedb_Pullups`] 4×6–10; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×35 giây/bên |
| C | Mông và thân giữa | Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×35 giây/bên; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 4×40 giây; Squat không tạ [`squat`] 4×40 giây; Nâng chân nằm [`nang-chan-nam-lying-leg-raise`] 4×35 giây; Xoay người Nga [`xoay-nguoi-nga-russian-twist`] 4×35 giây |
| D | Thân trên bổ sung | Chống đẩy tay rộng [`chong-day-tay-rong`] 4×35 giây; Kéo xà đơn nắm rộng [`keo-xa-don-nam-rong`] 4×6; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 4×12; Nâng lưng dưới trên ghế [`nang-lung-duoi-tren-ghe-hyperextension`] 4×12; Gập bụng chữ V [`fedb_Jackknife_Sit-Up`] 4×30 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 giảm khoảng 30% tổng khối lượng tập.
> - Tuần 8 giảm tải và đánh giá kỹ thuật.
> - Nghỉ giữa các hiệp: **60–90 giây**.

### 16. TC-NU-DATAP-GYM — Nữ · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 55–70 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Mông và đùi sau | Nâng hông tạ đòn [`nang-hong-ta-don-hip-thrust`] 4×8–12; Deadlift Romania với tạ đòn [`fedb_Romanian_Deadlift`] 4×8–10; Gập gối trên máy nằm [`gap-goi-tren-may-nam`] 4×12; Đá chân sau trên máy cáp [`da-chan-sau-tren-may-cap`] 3×12/bên; Đạp đùi trên máy Hip Abduction [`dap-dui-tren-may-hip-abduction`] 3×15 |
| B | Thân trên | Đẩy ngực tạ đơn ghế nghiêng [`day-nguc-ta-don-ghe-nghieng-2`] 4×10; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×10; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 4×10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×10; Nâng tạ đơn sang ngang [`nang-ta-don-sang-ngang`] 3×12 |
| C | Đùi trước và bắp chân | Squat tạ đòn trước [`squat-ta-don-truoc`] 4×8; Đạp chân trên máy [`fedb_Leg_Press`] 4×10–12; Squat Bulgarian một chân [`squat-bulgarian-mot-chan`] 3×10/bên; Duỗi chân trên máy [`duoi-chan-tren-may-leg-extension`] 3×12; Đứng nhón bắp chân trên máy [`fedb_Standing_Calf_Raises`] 4×15 |
| D | Thân trên và tay | Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 4×10; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 4×10/bên; Nâng tạ đơn gập người sau vai [`nang-ta-don-gap-nguoi-sau-vai`] 3×12; Cuốn tạ đơn kiểu búa [`cuon-ta-don-kieu-bua`] 3×12; Duỗi tay sau bằng cáp dây thừng [`duoi-tay-sau-bang-cap-day-thung`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy tắc chung.
> - Nghỉ giữa các hiệp: **60–90 giây**.
---

## 5. Nhóm mục tiêu: Tăng sức mạnh

### 17. SM-NAM-MOI-NHA — Nam · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 35–45 phút  
**Cách thực hiện:** hạ người trong 3 giây, dừng 1 giây ở vị trí khó và đứng/đẩy lên có kiểm soát.

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Squat và đẩy | Squat không tạ [`squat`] 4×25 giây; Chống đẩy [`fedb_Pushups`] 4×25 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 4×30 giây; Dead Bug [`dead-bug`] 3×25 giây/bên |
| B | Chân đơn và kéo | Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×25 giây/bên; Hít xà tay ngửa [`fedb_Chin-Up`] 4×4–6; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 4×8; Nhón gót một chân [`nhon-got-mot-chan`] 3×30 giây/bên |
| C | Toàn thân | Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×25 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 4×25 giây; Hít xà tay sấp [`fedb_Pullups`] 4×4–6; Nâng lưng dưới trên ghế [`nang-lung-duoi-tren-ghe-hyperextension`] 3×10 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với bài chính, **60–90 giây** đối với bài phụ.
> - Chỉ tăng khối lượng tập khi hoàn thành đúng kỹ thuật của tuần trước.

### 18. SM-NAM-MOI-GYM — Nam · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 45–60 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Kỹ thuật chân và đẩy | Goblet squat [`fedb_Goblet_Squat`] 4×6–8; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 4×6–8; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×8; Gập gối trên máy nằm [`gap-goi-tren-may-nam`] 3×10 |
| B | Hip hinge và vai | Deadlift với đòn tạ [`deadlift`] 4×5; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 4×6–8; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×8; Đứng nhón bắp chân trên máy [`fedb_Standing_Calf_Raises`] 3×12 |
| C | Chân và thân trên | Đạp chân trên máy [`fedb_Leg_Press`] 4×8; Đẩy ngực trên máy [`day-nguc-tren-may`] 4×8; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 4×8/bên; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 3×10 |

> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với bài chính, **60–90 giây** đối với bài phụ.
> - Khi hoàn thành tốt toàn bộ số lần lặp, người tập sẽ tăng nhẹ tải ở tuần tiếp theo.
### 19. SM-NAM-DATAP-NHA — Nam · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 40–50 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Đẩy mạnh | Chống đẩy trồng chuối [`fedb_Handstand_Push-Ups`] 5×20 giây; Chống đẩy chân cao [`chong-day-chan-cao`] 5×25 giây; Chống đẩy tay hẹp [`chong-day-tay-hep-diamond-push-up`] 4×25 giây; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×25 giây/bên |
| B | Chân đơn | Split Squat không tạ [`fedb_Bodyweight_Squat`] 5×25 giây/bên; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×25 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 5×25 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 4×30 giây/bên |
| C | Kéo mạnh | Hít xà tay sấp [`fedb_Pullups`] 5×4–6; Hít xà tay ngửa [`fedb_Chin-Up`] 5×4–6; Kéo xà đơn nắm rộng [`keo-xa-don-nam-rong`] 4×4–6; Nâng chân treo xà [`nang-chan-treo-xa-hanging-leg-raise`] 4×8 |
| D | Công suất | Squat nhảy [`squat-nhay`] 5×20 giây; Chống đẩy [`fedb_Pushups`] 5×25 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×25 giây/bên; Gập bụng chữ V [`fedb_Jackknife_Sit-Up`] 4×25 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 giảm khoảng 30% tổng khối lượng tập (Deload).
> - Tuần 8 giảm tải và đánh giá khả năng kiểm soát kỹ thuật trước khi chuyển sang chu kỳ mới.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với bài chính.

### 20. SM-NAM-DATAP-GYM — Nam · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 60–75 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Squat | Squat tạ đòn sau gáy [`squat-ta-don-sau-gay`] 5×5; Squat tạ đòn trước [`squat-ta-don-truoc`] 4×5; Đạp chân trên máy [`fedb_Leg_Press`] 4×8; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 4×8 |
| B | Bench | Đẩy ngực tạ đòn trên ghế phẳng [`day-nguc-ta-don-tren-ghe-phang`] 5×5; Đẩy ngực tạ đòn ghế nghiêng [`day-nguc-ta-don-ghe-nghieng`] 4×6; Chèo tạ đòn kiểu Pendlay [`cheo-ta-don-kieu-pendlay`] 5×5; Đẩy tạ đòn EZ nằm [`day-ta-don-ez-nam-skull-crusher`] 3×8 |
| C | Deadlift | Deadlift với đòn tạ [`deadlift`] 5×3–5; Deadlift Romania với tạ đòn [`fedb_Romanian_Deadlift`] 4×6; Chèo tạ đòn [`cheo-ta-don`] 4×6; Nhón gót tạ đòn [`nhon-got-ta-don`] 4×8 |
| D | Vai và kéo | Đẩy vai tạ đòn đứng [`day-vai-ta-don-dung`] 5×5; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×6–8; Chèo T-Bar ngược trên máy [`fedb_T-Bar_Row_with_Handle`] 4×6–8; Nhún vai với đòn tạ [`fedb_Barbell_Shrug`] 4×8 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy tắc chung.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với các bài chính, **90 giây** đối với bài phụ.

### 21. SM-NU-MOI-NHA — Nữ · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 35–45 phút  
**Cách thực hiện:** hạ người trong 3 giây, dừng 1 giây và hoàn thành từng lần với biên độ kiểm soát được.

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Squat và thân giữa | Squat không tạ [`squat`] 4×25 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 4×30 giây; Chống đẩy [`fedb_Pushups`] 4×25 giây; Dead Bug [`dead-bug`] 3×25 giây/bên |
| B | Chân đơn và kéo | Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×25 giây/bên; Hít xà tay ngửa [`fedb_Chin-Up`] 4×4–6; Nâng hông một chân [`nang-hong-mot-chan`] 4×25 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 3×30 giây/bên |
| C | Toàn thân | Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×25 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 4×25 giây; Nhúng người trên ghế [`nhung-nguoi-tren-ghe-bench-dip`] 4×8; Nâng lưng dưới trên ghế [`nang-lung-duoi-tren-ghe-hyperextension`] 3×10 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với bài chính, **60–90 giây** đối với bài phụ.
> - Chỉ tăng số lần lặp hoặc số hiệp khi hoàn thành đúng kỹ thuật.

### 22. SM-NU-MOI-GYM — Nữ · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 45–60 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân và ngực | Goblet squat [`fedb_Goblet_Squat`] 4×6–8; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 4×6–8; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×8; Gập gối trên máy ngồi [`gap-goi-tren-may-ngoi`] 3×10 |
| B | Chuỗi sau và vai | Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 4×8; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 4×6–8; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×8; Đạp đùi trên máy Hip Abduction [`dap-dui-tren-may-hip-abduction`] 3×10 |
| C | Chân và thân trên | Đạp chân trên máy [`fedb_Leg_Press`] 4×8; Nâng hông tạ đòn [`nang-hong-ta-don-hip-thrust`] 4×8; Đẩy ngực trên máy [`day-nguc-tren-may`] 4×8; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 4×8/bên |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với bài chính.
> - Khi hoàn thành đúng kỹ thuật, người tập tăng nhẹ tải hoặc số lần lặp ở tuần tiếp theo.

### 23. SM-NU-DATAP-NHA — Nữ · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 40–50 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Chân đơn mạnh | Split Squat không tạ [`fedb_Bodyweight_Squat`] 5×25 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 5×25 giây/bên; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×25 giây/bên; Nhón gót một chân [`nhon-got-mot-chan`] 4×30 giây/bên |
| B | Đẩy và core | Chống đẩy chân cao [`chong-day-chan-cao`] 5×25 giây; Chống đẩy tay hẹp [`chong-day-tay-hep-diamond-push-up`] 4×25 giây; Chống đẩy trồng chuối [`fedb_Handstand_Push-Ups`] 4×20 giây; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×25 giây/bên |
| C | Kéo | Hít xà tay ngửa [`fedb_Chin-Up`] 5×4–6; Hít xà tay sấp [`fedb_Pullups`] 5×4–6; Kéo xà đơn nắm rộng [`keo-xa-don-nam-rong`] 4×4–6; Nâng chân treo xà [`nang-chan-treo-xa-hanging-leg-raise`] 4×8 |
| D | Công suất chân | Squat nhảy [`squat-nhay`] 5×20 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×25 giây/bên; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 4×30 giây; Gập bụng chữ V [`fedb_Jackknife_Sit-Up`] 4×25 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 giảm khoảng 30% tổng khối lượng tập (Deload).
> - Tuần 8 giảm tải, đánh giá khả năng kiểm soát kỹ thuật và mức tiến bộ.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với bài chính.

### 24. SM-NU-DATAP-GYM — Nữ · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 60–75 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Squat và mông | Squat tạ đòn sau gáy [`squat-ta-don-sau-gay`] 5×5; Nâng hông tạ đòn [`nang-hong-ta-don-hip-thrust`] 5×5–6; Squat Bulgarian một chân [`squat-bulgarian-mot-chan`] 4×6/bên; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 4×8 |
| B | Đẩy và kéo | Đẩy ngực tạ đòn trên ghế phẳng [`day-nguc-ta-don-tren-ghe-phang`] 5×5; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 5×6; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 4×6; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×6–8 |
| C | Deadlift | Deadlift với đòn tạ [`deadlift`] 5×3–5; Deadlift Romania với tạ đòn [`fedb_Romanian_Deadlift`] 4×6; Đạp chân trên máy [`fedb_Leg_Press`] 4×8; Gập gối trên máy nằm [`gap-goi-tren-may-nam`] 4×8 |
| D | Thân trên và chân trước | Squat tạ đòn trước [`squat-ta-don-truoc`] 5×5; Đẩy ngực tạ đơn ghế nghiêng [`day-nguc-ta-don-ghe-nghieng-2`] 4×6–8; Chèo tạ đơn một tay [`cheo-ta-don-mot-tay`] 4×6–8/bên; Đẩy vai tạ đòn đứng [`day-vai-ta-don-dung`] 4×5 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy tắc chung.
> - Nghỉ giữa các hiệp: **2–3 phút** đối với các bài chính, **90 giây** đối với bài phụ.
---

## 6. Nhóm mục tiêu: Khỏe và dẻo dai

### 25. KD-NAM-MOI-NHA — Nam · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 25–35 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Vận động toàn thân | Chuỗi giãn cơ toàn thân [`fedb_Worlds_Greatest_Stretch`] 3×20 giây/bên; Squat không tạ [`squat`] 3×30 giây; Chống đẩy [`fedb_Pushups`] 3×25 giây; Dead Bug [`dead-bug`] 3×30 giây/bên; Nhảy dây [`nhay-day`] 6×30 giây |
| B | Hông và thân giữa | Giãn cơ Frog Rocking [`fedb_Childs_Pose`] 3×30 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×35 giây; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 3×25 giây/bên; Gập bụng ngược [`fedb_Reverse_Crunch`] 3×30 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 5×25 giây |
| C | Linh hoạt và sức bền | Giãn cơ khép và háng [`fedb_Adductor_Groin`] 3×20 giây; Split Squat không tạ [`fedb_Bodyweight_Squat`] 3×25 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 3×25 giây; Chạm gót luân phiên [`fedb_Alternate_Heel_Touchers`] 3×35 giây; Đạp xe trên không [`fedb_Air_Bike`] 3×35 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Thời gian giữ tư thế và bài cardio được tăng dần theo từng tuần.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 26. KD-NAM-MOI-GYM — Nam · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Tim mạch và máy toàn thân | Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 15 phút; Đạp chân trên máy [`fedb_Leg_Press`] 3×12; Đẩy ngực trên máy [`day-nguc-tren-may`] 3×12; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 3×12 |
| B | Nhịp đều | Tập máy elliptical [`fedb_Elliptical_Trainer`] 15 phút; Goblet squat [`fedb_Goblet_Squat`] 3×10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 3×10; Xoay vai ngoài với dây kháng lực [`xoay-vai-ngoai-voi-day-khang-luc`] 3×12 |
| C | Đi bộ và thân giữa | Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 15 phút; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 3×10; Ngồi đẩy vai tạ đơn [`fedb_Seated_Dumbbell_Press`] 3×10; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Cardio tăng dần thời lượng theo từng tuần; các bài sức mạnh tăng nhẹ số lần lặp khi hoàn thành đúng kỹ thuật.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 27. KD-NAM-DATAP-NHA — Nam · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Mobility và chân | Chuỗi giãn cơ toàn thân [`fedb_Worlds_Greatest_Stretch`] 4×20 giây/bên; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×35 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 4×30 giây/bên; Nhảy dây [`nhay-day`] 10×45 giây |
| B | Thân trên và core | Chống đẩy [`fedb_Pushups`] 4×35 giây; Hít xà tay ngửa [`fedb_Chin-Up`] 4×6–8; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×35 giây/bên; Đạp xe trên không [`fedb_Air_Bike`] 4×45 giây |
| C | Hông và cột sống | Giãn cơ Frog Rocking [`fedb_Childs_Pose`] 4×30 giây; Giãn cơ khép và háng [`fedb_Adductor_Groin`] 4×20 giây; Nâng lưng dưới trên ghế [`nang-lung-duoi-tren-ghe-hyperextension`] 4×12; Dead Bug [`dead-bug`] 4×35 giây/bên |
| D | Conditioning | Squat nhảy [`squat-nhay`] 4×25 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×35 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 4×35 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 8×30 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 giảm khoảng 30% tổng khối lượng tập (Deload).
> - Tuần 8 giảm tải và đánh giá khả năng phục hồi.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 28. KD-NAM-DATAP-GYM — Nam · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 45–60 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Aerobic và chân | Tập máy elliptical [`fedb_Elliptical_Trainer`] 20 phút; Goblet squat [`fedb_Goblet_Squat`] 4×12; Gập gối trên máy ngồi [`gap-goi-tren-may-ngoi`] 4×12; Đứng nhón bắp chân trên máy [`fedb_Standing_Calf_Raises`] 4×15 |
| B | Thân trên bền bỉ | Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 15 phút; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 4×12; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×12; Nâng tạ đơn sang ngang [`nang-ta-don-sang-ngang`] 3×15 |
| C | Chuỗi sau và core | Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 20 phút; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 4×12; Kéo cáp một tay [`keo-cap-mot-tay`] 4×12/bên; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 4×15 |
| D | Circuit | Vung tạ ấm một tay [`fedb_One-Arm_Kettlebell_Swings`] 4×15/bên; Bước lên bục tạ đơn [`buoc-len-buc-ta-don`] 4×12/bên; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×12; Leo cầu thang trên máy [`fedb_Stairmaster`] 15 phút |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Thời lượng các bài cardio và giữ tư thế tăng dần theo từng tuần.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 29. KD-NU-MOI-NHA — Nữ · Mới bắt đầu · Tại nhà

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 25–35 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Mobility và chân | Chuỗi giãn cơ toàn thân [`fedb_Worlds_Greatest_Stretch`] 3×20 giây/bên; Squat không tạ [`squat`] 3×30 giây; Nâng hông cầu mông [`fedb_Butt_Lift_Bridge`] 3×35 giây; Dead Bug [`dead-bug`] 3×30 giây/bên; Nhảy dây [`nhay-day`] 6×30 giây |
| B | Hông và thân trên | Giãn cơ Frog Rocking [`fedb_Childs_Pose`] 3×30 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 3×25 giây/bên; Chống đẩy [`fedb_Pushups`] 3×25 giây; Gập bụng ngược [`fedb_Reverse_Crunch`] 3×30 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 5×25 giây |
| C | Linh hoạt và thăng bằng | Giãn cơ khép và háng [`fedb_Adductor_Groin`] 3×20 giây; Split Squat không tạ [`fedb_Bodyweight_Squat`] 3×25 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 3×25 giây/bên; Chạm gót luân phiên [`fedb_Alternate_Heel_Touchers`] 3×35 giây; Đạp xe trên không [`fedb_Air_Bike`] 3×35 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Thời lượng các bài cardio và giữ tư thế tăng dần theo từng tuần.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 30. KD-NU-MOI-GYM — Nữ · Mới bắt đầu · Phòng tập

**Thời lượng:** 6 tuần · **Lịch:** 3 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Aerobic và chân | Tập máy elliptical [`fedb_Elliptical_Trainer`] 15 phút; Đạp chân trên máy [`fedb_Leg_Press`] 3×12; Đạp đùi trên máy Hip Abduction [`dap-dui-tren-may-hip-abduction`] 3×12; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 3×12 |
| B | Nhịp đều và thân trên | Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 15 phút; Goblet squat [`fedb_Goblet_Squat`] 3×10; Đẩy ngực trên máy [`day-nguc-tren-may`] 3×12; Xoay vai ngoài với dây kháng lực [`xoay-vai-ngoai-voi-day-khang-luc`] 3×12 |
| C | Đi bộ và chuỗi sau | Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 15 phút; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 3×10; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 3×10; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 3×12 |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload theo **Mục 2.3**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Thời lượng cardio tăng dần theo từng tuần; các bài theo số lần tăng nhẹ khi hoàn thành đúng kỹ thuật.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 31. KD-NU-DATAP-NHA — Nữ · Đã tập · Tại nhà

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 35–45 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Mobility và chân đơn | Chuỗi giãn cơ toàn thân [`fedb_Worlds_Greatest_Stretch`] 4×20 giây/bên; Chùng chân bước tới [`fedb_Bodyweight_Walking_Lunge`] 4×35 giây/bên; Nâng hông một chân [`nang-hong-mot-chan`] 4×35 giây/bên; Nhảy dây [`nhay-day`] 10×45 giây |
| B | Thân trên và core | Chống đẩy chân cao [`chong-day-chan-cao`] 4×30 giây; Hít xà tay ngửa [`fedb_Chin-Up`] 4×6–8; Plank chạm vai [`plank-cham-vai-shoulder-tap-plank`] 4×35 giây/bên; Đạp xe trên không [`fedb_Air_Bike`] 4×45 giây |
| C | Hông và kiểm soát | Giãn cơ Frog Rocking [`fedb_Childs_Pose`] 4×30 giây; Giãn cơ khép và háng [`fedb_Adductor_Groin`] 4×20 giây; Bước tấn kiểu Curtsy [`buoc-tan-kieu-curtsy`] 4×35 giây/bên; Dead Bug [`dead-bug`] 4×35 giây/bên |
| D | Conditioning | Squat nhảy [`squat-nhay`] 4×25 giây; Split Squat không tạ [`fedb_Bodyweight_Squat`] 4×35 giây/bên; Chống đẩy tay rộng [`chong-day-tay-rong`] 4×35 giây; Leo núi tại chỗ [`fedb_Mountain_Climbers`] 8×30 giây |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 giảm khoảng 30% tổng khối lượng tập (Deload).
> - Tuần 8 giảm tải và đánh giá khả năng phục hồi.
> - Nghỉ giữa các hiệp: **30–60 giây**.
### 32. KD-NU-DATAP-GYM — Nữ · Đã tập · Phòng tập

**Thời lượng:** 8 tuần · **Lịch:** 4 buổi/tuần · **Mỗi buổi:** 45–60 phút

| Buổi | Trọng tâm | Bài tập |
|---|---|---|
| A | Aerobic và chân | Tập máy elliptical [`fedb_Elliptical_Trainer`] 20 phút; Goblet squat [`fedb_Goblet_Squat`] 4×12; Gập gối trên máy ngồi [`gap-goi-tren-may-ngoi`] 4×12; Đạp đùi trên máy Hip Abduction [`dap-dui-tren-may-hip-abduction`] 4×15 |
| B | Thân trên bền bỉ | Đạp xe tại chỗ nhịp nhẹ [`fedb_Bicycling`] 15 phút; Đẩy ngực với tạ đơn [`fedb_Dumbbell_Bench_Press`] 4×12; Ngồi kéo cáp [`fedb_Seated_Cable_Rows`] 4×12; Nâng tạ đơn sang ngang [`nang-ta-don-sang-ngang`] 3×15 |
| C | Mông, đùi sau và core | Đi bộ máy chạy bộ có độ dốc [`fedb_Running_Treadmill`] 20 phút; Nâng hông tạ đòn [`nang-hong-ta-don-hip-thrust`] 4×12; Romanian Deadlift tạ đơn [`romanian-deadlift-ta-don-2`] 4×12; Gập bụng bằng cáp [`gap-bung-bang-cap-cable-crunch`] 4×15 |
| D | Circuit | Bước lên bục tạ đơn [`buoc-len-buc-ta-don`] 4×12/bên; Đá chân sau trên máy cáp [`da-chan-sau-tren-may-cap`] 4×12/bên; Kéo xô tay rộng [`fedb_Wide-Grip_Lat_Pulldown`] 4×12; Leo cầu thang trên máy [`fedb_Stairmaster`] 15 phút |
> **Áp dụng quy tắc chung**
>
> - Lộ trình áp dụng Progressive Overload dành cho nhóm **Đã tập (8 tuần)**.
> - Chế độ thực hiện tuân theo **Mục 2.4**: bài không dụng cụ, cardio, giãn cơ và giữ tư thế dùng **Countdown Timer**; bài kháng lực có dụng cụ dùng **Voice Cue**.
> - Tuần 4 và tuần 8 thực hiện Deload theo quy tắc chung.
> - Nghỉ giữa các hiệp: **30–60 giây**.
---

## 7. Biến thể 2, 3 và 4 buổi mỗi tuần

Mỗi lộ trình trong 32 lộ trình phía trên có ba biến thể tần suất. Trên giao diện vẫn chỉ hiển thị 32 lộ trình chính; sau khi người dùng chọn số ngày tập, hệ thống chọn một `frequencyVariant` tương ứng.

> 32 lộ trình chính × 3 tần suất = 96 biến thể lịch tập.

### 7.1. Lịch ngày tập mặc định

| Số buổi | Lịch ưu tiên | Lịch thay thế | Quy tắc nghỉ |
|---|---|---|---|
| 2 buổi | Thứ 2 và Thứ 5 | Thứ 3 và Thứ 6 | Cách nhau ít nhất 2 ngày |
| 3 buổi | Thứ 2, Thứ 4 và Thứ 6 | Thứ 3, Thứ 5 và Chủ nhật | Không có hai buổi sức mạnh nặng liên tiếp |
| 4 buổi | Thứ 2, Thứ 3, Thứ 5 và Thứ 7 | Thứ 2, Thứ 4, Thứ 6 và Chủ nhật | Không tập nặng cùng nhóm cơ trong hai ngày liên tiếp |

Nếu người dùng tự chọn thứ trong tuần, hệ thống phải kiểm tra khoảng nghỉ. Không tự động thay bằng ngày khác mà không thông báo.

### 7.2. Cách sử dụng ngân hàng buổi A/B/C/D

Các bảng ở phần 3–6 là ngân hàng buổi tập của từng lộ trình:

- Lộ trình **mới bắt đầu** hiện có A/B/C.
- Lộ trình **đã tập** hiện có A/B/C/D.
- Khi người mới chọn 4 ngày, hệ thống tạo thêm buổi D nhẹ từ chính các bài đã có trong A/B/C; không lấy bài ngoài lộ trình.

#### Người mới bắt đầu

| Tần suất | Cách xếp buổi |
|---|---|
| 2 buổi | Buổi 1 lấy các mẫu vận động chính từ A và một bài kéo/core từ B. Buổi 2 lấy các mẫu chính từ C và một bài đẩy/chân từ B. Mỗi buổi tối đa 6 bài, vì vậy B được phân bổ lại chứ không bị bỏ. |
| 3 buổi | Tập nguyên A, B và C. Đây là biến thể mặc định. |
| 4 buổi | Tập A, B, C và D nhẹ. D chỉ dùng 60–70% số hiệp của buổi thường, ưu tiên kỹ thuật, mobility hoặc tim mạch nhẹ. |

#### Người đã tập

| Tần suất | Cách xếp buổi |
|---|---|
| 2 buổi | Tạo hai buổi toàn thân: Full Body 1 lấy bài chính từ A+B; Full Body 2 lấy bài chính từ C+D. Phụ trợ còn lại luân phiên theo tuần. |
| 3 buổi | Luân phiên bốn buổi qua các tuần: tuần 1 A/B/C; tuần 2 D/A/B; tuần 3 C/D/A; tuần 4 B/C/D rồi lặp lại. |
| 4 buổi | Tập nguyên A, B, C và D. Đây là biến thể mặc định. |

### 7.3. Buổi D nhẹ cho người mới

| Mục tiêu | Nội dung buổi D | Cường độ |
|---|---|---|
| Giảm mỡ | 1 bài chân, 1 bài thân trên, 1 bài core và 1 bài conditioning đã xuất hiện trong A/B/C | 2 hiệp/bài; conditioning 10–15 phút |
| Tăng cơ | 1 bài chân, 1 bài đẩy, 1 bài kéo và 1 bài core trong A/B/C | 2 hiệp/bài, dừng khi còn có thể làm thêm khoảng 3 lần |
| Tăng sức mạnh | Luyện kỹ thuật 3 mẫu chính của A/B/C, không tập đến mệt | 2–3 hiệp × 5 lần, dùng khoảng 50–60% tải của buổi chính |
| Khỏe và dẻo dai | Mobility, aerobic nhịp đều và core nhẹ đã có trong A/B/C | 20–30 phút, vẫn nói được câu hoàn chỉnh |

### 7.4. Khối lượng theo mục tiêu và tần suất

Tăng số ngày không có nghĩa là nhân toàn bộ khối lượng của một buổi lên nhiều lần. Tổng khối lượng tuần chỉ tăng có kiểm soát và được chia nhỏ hơn.

| Mục tiêu | 2 buổi/tuần | 3 buổi/tuần | 4 buổi/tuần |
|---|---|---|---|
| Giảm mỡ | 2 buổi toàn thân, 6 bài/buổi, thêm 10–15 phút conditioning | A/B/C, 5–6 bài/buổi | 2 buổi sức mạnh + 2 buổi circuit/conditioning, 4–5 bài/buổi |
| Tăng cơ | 2 buổi toàn thân, 6–8 bài/buổi | A/B/C hoặc Trên–Dưới–Toàn thân, 5–7 bài/buổi | 2 buổi thân trên + 2 buổi thân dưới, 4–6 bài/buổi |
| Tăng sức mạnh | 2 buổi toàn thân A/B, 3–4 bài chính/buổi | Một trọng tâm chính mỗi ngày, 4–5 bài/buổi | 2 ngày thân dưới + 2 ngày thân trên, 4–5 bài/buổi |
| Khỏe và dẻo dai | 2 buổi toàn thân kết hợp aerobic | 1 sức mạnh + 1 aerobic + 1 mobility/toàn thân | 2 sức mạnh nhẹ + 1 aerobic + 1 mobility/conditioning |

### 7.5. Ánh xạ đủ 32 lộ trình

Các ký hiệu dưới đây sử dụng đúng buổi A/B/C/D đã mô tả trong từng lộ trình:

- `FB1(A+B)`: buổi toàn thân 1 được gộp từ A và B.
- `FB2(C+D)`: buổi toàn thân 2 được gộp từ C và D.
- `D-GM`, `D-TC`, `D-SM`, `D-KD`: buổi D nhẹ theo bảng 7.3.
- `A/B/C ↔ D`: lịch xoay bốn buổi dành cho người đã tập nhưng chỉ chọn 3 ngày.

| STT | Mã lộ trình | 2 buổi/tuần | 3 buổi/tuần | 4 buổi/tuần |
|---:|---|---|---|---|
| 01 | GM-NAM-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-GM |
| 02 | GM-NAM-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-GM |
| 03 | GM-NAM-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 04 | GM-NAM-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 05 | GM-NU-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-GM |
| 06 | GM-NU-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-GM |
| 07 | GM-NU-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 08 | GM-NU-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 09 | TC-NAM-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-TC |
| 10 | TC-NAM-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-TC |
| 11 | TC-NAM-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 12 | TC-NAM-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 13 | TC-NU-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-TC |
| 14 | TC-NU-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-TC |
| 15 | TC-NU-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 16 | TC-NU-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 17 | SM-NAM-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-SM |
| 18 | SM-NAM-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-SM |
| 19 | SM-NAM-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 20 | SM-NAM-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 21 | SM-NU-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-SM |
| 22 | SM-NU-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-SM |
| 23 | SM-NU-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 24 | SM-NU-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 25 | KD-NAM-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-KD |
| 26 | KD-NAM-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-KD |
| 27 | KD-NAM-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 28 | KD-NAM-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 29 | KD-NU-MOI-NHA | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-KD |
| 30 | KD-NU-MOI-GYM | FB1(A+B), FB2(B+C) | A, B, C | A, B, C, D-KD |
| 31 | KD-NU-DATAP-NHA | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |
| 32 | KD-NU-DATAP-GYM | FB1(A+B), FB2(C+D) | A/B/C ↔ D | A, B, C, D |

### 7.6. Ví dụ dữ liệu cho một lộ trình

Một `Program` vẫn có một tên hiển thị, nhưng trỏ tới ba `ProgramVersion` bất biến:

```json
{
  "programId": "GM-NAM-MOI-NHA",
  "frequencyVariants": {
    "2": "GM-NAM-MOI-NHA-2D-v1",
    "3": "GM-NAM-MOI-NHA-3D-v1",
    "4": "GM-NAM-MOI-NHA-4D-v1"
  }
}
```

Mỗi version phải có danh sách session riêng. Khi người dùng đổi từ 2 sang 4 ngày, hệ thống tạo enrollment mới cho version 4 ngày và hủy các occurrence chưa tập của version cũ; completion đã có vẫn được giữ nguyên.

### 7.7. Điều chỉnh tiến độ theo số buổi

| Tần suất | Người mới bắt đầu | Người đã tập |
|---|---|---|
| 2 buổi | 6 tuần; tuần 1–2 dùng 2 hiệp, tuần 3–4 dùng số hiệp chuẩn, tuần 5–6 tăng lần hoặc thời gian | 8 tuần; tăng tải chậm hơn vì mỗi buổi dài, phụ trợ luân phiên giữa các tuần |
| 3 buổi | 6 tuần; đây là nhịp mặc định để học kỹ thuật và tạo thói quen | 8 tuần; xoay A/B/C/D để không bỏ buổi D |
| 4 buổi | 6 tuần; buổi D luôn nhẹ, không biến thành ngày sức mạnh nặng thứ tư | 8 tuần; tuần 4 và tuần 8 giảm khoảng 30% tổng số hiệp |

---

## 8. Quy tắc triển khai vào Firebase

Mỗi lộ trình khi chuyển thành `ProgramVersion` cần:

1. lưu đúng mã lộ trình ở tiêu đề;
2. ánh xạ đầy đủ bốn thuộc tính mục tiêu, giới tính, kinh nghiệm và môi trường;
3. chỉ publish khi mọi exercise ID còn `published`, `active` và visible;
4. ghim version khi người dùng đăng ký lộ trình;
5. không âm thầm thay bài nếu một exercise bị draft hoặc recalled;
6. có ngày nghỉ giữa các buổi sức mạnh cùng nhóm cơ;
7. giữ completion cũ khi phát hành phiên bản lộ trình mới;
8. chạy `ProgramCatalogValidator` trước khi ghi Firestore;
9. không sửa `ProgramVersion` để tăng độ khó cho một người dùng; lưu quyết định progression riêng trên enrollment;
10. chỉ áp dụng progression cho occurrence chưa bắt đầu, không sửa snapshot của buổi đang tập hoặc đã hoàn thành.

## 9. Ghi chú kiểm duyệt

- Tài liệu là bản thiết kế catalog, chưa tự động ghi 32 lộ trình và 96 biến thể tần suất vào Firestore.
- Progression Engine ở Mục 13 là đặc tả triển khai; code ứng dụng, migration Firestore và test tương ứng phải được thực hiện riêng trước khi bật cho người dùng.
- Tất cả ID bài tập đặt trong dấu ngoặc vuông đã được đối chiếu với snapshot 163 bài visible ngày 31/07/2026.
- Trước khi publish production, cần duyệt lại thứ tự bài, tổng thời gian, ngày nghỉ, accessibility copy và các trường hợp sức khỏe đặc biệt.

## 10. Execution Mode Specification

Mục này là hợp đồng triển khai cho dữ liệu Firebase, validator và Active Workout.

### 10.1. Ma trận lựa chọn

| Điều kiện | executionMode | cueMode | targetType |
|---|---|---|---|
| Không dụng cụ/bodyweight | `timer` | `countdown` | `durationSeconds` |
| Cardio, giãn cơ, mobility hoặc giữ tư thế | `timer` | `countdown` | `durationSeconds` |
| Kháng lực có tạ, máy, cáp, dây, xà hoặc ghế/bục | `repetition` | `voice` | `repetitions` |

Ngoại lệ có chủ đích: Jump Rope, Treadmill, Cycling, Elliptical và Stairmaster có dụng cụ nhưng vẫn dùng timer.

### 10.2. Thứ tự ưu tiên cấu hình

1. Override tại `ExercisePrescription`.
2. Default đã kiểm duyệt tại `Exercise`.
3. Suy luận từ `targetType` chỉ dùng cho dữ liệu cũ chưa migration.

Sau khi catalog được migration, mọi prescription phải có cấu hình tường minh; ứng dụng không được đổi mode giữa một buổi đang chạy.

### 10.3. Validation trước khi publish

`ProgramCatalogValidator` phải từ chối khi:

- Bài không dụng cụ có `executionMode = repetition`.
- `timer` không đi cùng `countdown` và `durationSeconds`.
- `repetition` không đi cùng `voice` và `repetitions`.
- Timer không có một thời lượng chính xác, dương.
- Repetition không có mục tiêu dương hoặc thiếu tempo.
- Bài thay thế làm thay đổi mode nhưng prescription không được cập nhật tương ứng.
- Thời gian nghỉ hoặc chuyển bài âm hay vượt giới hạn sản phẩm.

---

## 11. Audio, Countdown và Voice Cue Specification

### 11.1. Countdown trước hiệp

Tên bài chỉ hiển thị trên UI. Không đưa tên bài vào hàng đợi TTS trước khi bắt đầu.

| Thời điểm | Âm thanh |
|---|---|
| Trước T-3 | Im lặng; chỉ hiển thị tên bài và số hiệp |
| T-3 | “3” |
| T-2 | “2” |
| T-1 | “1” |
| T-0 | Âm báo ngắn |
| Sau T-0 | Bắt đầu timer hoặc cue pha 1 |

Ngay trước T-3, audio controller phải flush câu đang phát. Nếu câu thông báo nghỉ chưa kết thúc thì hủy câu đó; countdown không được chờ tên bài hoặc thông báo dài đọc xong.

### 11.2. Chu kỳ repetition

```text
T-0 của lần lặp: phát “1”
→ chạy tempo pha 1
→ giữ nếu tempoHold > 0
→ phát “2”
→ chạy tempo pha 2
→ hoàn thành pha 2
→ completedReps += 1
```

- UI hiển thị `Lần n/N`.
- TTS luôn lặp cue pha “1–2”; không thay “1” bằng số thứ tự lần.
- Nếu đạt `targetReps`, gọi complete set đúng một lần và hủy mọi cue còn chờ.
- Sau countdown cần một khoảng đệm ngắn trước cue “1” đầu tiên để hai số “1” không chồng nhau.
- Khi hoàn thành hiệp, chỉ phát thông báo ngắn như “Hoàn thành. Nghỉ 60 giây.” nếu thời gian đủ dài; trước countdown kế tiếp vẫn phải flush TTS.

### 11.3. Không chồng âm

Tại một thời điểm chỉ có một nguồn speech được quyền phát:

1. cảnh báo an toàn;
2. countdown “3–2–1”;
3. repetition cue “1–2”;
4. thông báo nghỉ;
5. thông báo phụ.

Nguồn có ưu tiên cao hơn được quyền hủy nguồn thấp hơn. Tên bài không thuộc danh sách speech và luôn chỉ hiển thị bằng hình ảnh.

---

## 12. Data Model Extension

### 12.1. Prescription timer

```json
{
  "sets": 3,
  "targetType": "durationSeconds",
  "targetRange": {
    "minimum": 45,
    "maximum": 45
  },
  "executionMode": "timer",
  "cueMode": "countdown",
  "perSide": false,
  "restBetweenSetsSeconds": 45,
  "transitionAfterExerciseSeconds": 60
}
```

### 12.2. Prescription repetition

```json
{
  "sets": 3,
  "targetType": "repetitions",
  "targetRange": {
    "minimum": 10,
    "maximum": 10
  },
  "executionMode": "repetition",
  "cueMode": "voice",
  "tempoUp": 2,
  "tempoHold": 1,
  "tempoDown": 2,
  "cues": [
    "Nâng hoặc đẩy",
    "Hạ có kiểm soát"
  ],
  "restBetweenSetsSeconds": 60,
  "transitionAfterExerciseSeconds": 75
}
```

`cues[0]` mô tả pha 1 và `cues[1]` mô tả pha 2. Voice vẫn phát số “1–2”; nhãn mô tả được dùng cho UI và accessibility.

### 12.3. Snapshot lúc bắt đầu buổi

Khi bắt đầu buổi, snapshot bất biến phải chứa ít nhất:

- `exerciseId`, tên hiển thị và equipment;
- `setCount`, target và mode;
- `perSide` và side hiện tại nếu bài chạy theo từng bên;
- `workDurationSeconds` cho timer;
- `tempoUp`, `tempoHold`, `tempoDown` cho repetition;
- `restBetweenSetsSeconds` và `transitionAfterExerciseSeconds`;
- version của prescription, media và cue.

Thay đổi catalog sau đó không được làm đổi một buổi đang chạy hoặc lịch sử đã lưu.

---

## 13. Progression Engine Specification

### 13.1. Mục tiêu

Progression Engine tạo thử thách tăng dần theo từng tuần nhưng không bắt buộc tăng khi người dùng chưa sẵn sàng. Các tuần bình thường có quyết định `increase` phải khó hơn tuần bình thường trước đó; tuần deload là ngoại lệ có chủ đích.

Engine chạy tại ranh giới tuần, sau khi tuần nguồn đã kết thúc. Kết quả phải xác định, idempotent và được lưu trước khi tạo target cho tuần kế tiếp. Mỗi quyết định áp dụng cho một prescription cụ thể trong enrollment.

### 13.2. Baseline và planned volume

Baseline là target của `ProgramVersion` sau khi đã chọn biến thể 2, 3 hoặc 4 buổi/tuần, trước khi áp dụng progression cá nhân.

Planned volume của một prescription:

```text
sideMultiplier = perSide ? 2 : 1

timerVolume = sets × durationSeconds × sideMultiplier
repetitionVolume = sets × targetReps.maximum × sideMultiplier
```

`challengeIndex` dùng để so sánh với baseline, không cộng trực tiếp giây và số lần:

```text
prescriptionIndex = plannedVolumeCurrent / plannedVolumeBaseline
challengeIndex = trung bình prescriptionIndex của các prescription trong tuần × 100
```

- Baseline có `challengeIndex = 100`.
- Tuần bình thường có quyết định `increase` phải có `challengeIndex` lớn hơn tuần bình thường trước.
- Không dùng `challengeIndex` để so sánh hai lộ trình hoặc hai người dùng khác nhau.
- Với lịch A/B/C/D xoay vòng, so sánh prescription với baseline tương ứng của chính buổi đó.

### 13.3. Dữ liệu đánh giá tuần trước

```text
completionRate = completedSetCount / scheduledSetCount
```

- Hai giá trị trên chỉ tính các occurrence của cùng prescription trong tuần nguồn.
- Hiệp `completed` được tính vào tử số.
- Hiệp `skipped`, buổi `partiallyCompleted`, `abandoned`, `missed` hoặc `cancelled` không được xem là hoàn thành.
- Timer `/bên` chỉ tạo một hiệp `completed` khi cả hai bên đã kết thúc.
- Buổi giảm theo readiness được đánh giá trên target giảm đã snapshot cho chính buổi đó, nhưng tuần có readiness giảm không tự động được tăng độ khó.

### 13.4. Điều kiện quyết định

Thứ tự ưu tiên: `safetyHold` → `deload` → `regress` → `increase` → `hold`.

| Điều kiện tuần nguồn | Quyết định tuần sau |
|---|---|
| Có cờ an toàn, bỏ qua vì đau/khó chịu hoặc dấu hiệu cảnh báo | `safetyHold`: không tăng; trường hợp cảnh báo y tế phải dừng lộ trình và yêu cầu đánh giá phù hợp |
| Tuần sau là tuần 4 hoặc 8 của nhóm đã tập | `deload`: giảm 25–30% planned volume |
| `completionRate >= 90%`, không có cờ an toàn và không dùng readiness giảm | `increase`: tăng đúng một biến |
| `70% <= completionRate < 90%` | `hold`: giữ nguyên target gần nhất |
| `completionRate < 70%` | `regress`: giảm một bước nhưng không thấp hơn `safeFloor` đã biên soạn |
| Không có đủ dữ liệu tuần nguồn | `hold`: không suy đoán rằng người dùng đã sẵn sàng tăng |

Một tuần `hold` không làm mất tiến độ đã đạt; tuần sau tiếp tục đánh giá từ target đang giữ.

### 13.5. Kích thước bước và giới hạn chu kỳ

| Loại target | Một bước tăng/giảm | Trần tăng trong một chu kỳ |
|---|---|---|
| Timer ngắn, target tối đa 90 giây | 5 giây mỗi hiệp | Baseline +20 giây |
| Cardio liên tục trên 90 giây | 60 giây mỗi hiệp | Baseline +4 phút |
| Repetition | 1 lần mỗi hiệp; tăng cả minimum và maximum, giữ nguyên độ rộng khoảng | Baseline +4 lần |
| Sets | 1 hiệp | Tối đa baseline +1 hiệp |

Quy tắc:

1. Mỗi tuần chỉ thay đổi một trong các biến: duration, repetitions hoặc sets.
2. Target `/bên` tăng cùng một lượng cho cả hai bên.
3. Tuần 4 của người mới có thể tăng 1 set như volume step dù target chưa chạm trần; Peak Week của người đã tập chỉ tăng 1 set khi duration/repetitions đã chạm trần chu kỳ.
4. Không tự động tăng tải tạ vì ứng dụng hiện không có dữ liệu tải thực tế đủ tin cậy; người dùng có thể tự chọn tải phù hợp với target đã biên soạn.
5. `safeFloor` do catalog quy định theo từng prescription; engine không tự đặt một ngưỡng chung cho mọi bài.

### 13.6. Lịch tăng cho chu kỳ 6 tuần

| Tuần | Biến được phép thay đổi khi đủ điều kiện |
|---|---|
| 1 | Baseline |
| 2 | +1 bước duration hoặc repetitions |
| 3 | +1 bước duration hoặc repetitions |
| 4 | +1 set; nếu biến thể tần suất đã tăng sets thì không tăng thêm |
| 5 | +1 bước duration hoặc repetitions |
| 6 | +1 bước duration hoặc repetitions, tạo Challenge Week |

Nếu một tuần nhận `hold`, target tuần sau bằng tuần trước. Nếu nhận `regress`, giảm một bước và các tuần tiếp theo chỉ tăng lại sau khi đạt điều kiện.

### 13.7. Lịch tăng cho chu kỳ 8 tuần

| Tuần | Biến được phép thay đổi khi đủ điều kiện |
|---|---|
| 1 | Baseline |
| 2 | +1 bước duration hoặc repetitions |
| 3 | +1 bước duration hoặc repetitions |
| 4 | Deload 25–30% so với tuần 3 |
| 5 | Trở lại mức tuần 3 rồi +1 bước nếu tuần 3 đủ điều kiện và không có cờ an toàn |
| 6 | +1 bước duration hoặc repetitions |
| 7 | Peak Week; có thể +1 set nếu target đã chạm trần |
| 8 | Deload 25–30% so với tuần 7 |

Tuần 5 được so với tuần 3, không so với tuần deload 4. Tương tự, chu kỳ mới sau tuần 8 phải dùng kết quả đánh giá toàn chu kỳ, không mặc định lấy target Peak Week làm baseline mới.

### 13.8. Lưu quyết định progression

Không sửa dữ liệu bất biến của `ProgramVersion`. Mỗi enrollment lưu một quyết định theo tuần:

```json
{
  "policyVersion": "progression_v1",
  "enrollmentId": "enrollmentId",
  "programVersionId": "GM-NAM-MOI-NHA-3D-v1",
  "prescriptionId": "pushup-session-a",
  "sourceWeek": 2,
  "targetWeek": 3,
  "decision": "increase",
  "completionRate": 0.94,
  "reasonCodes": ["completion_threshold_met"],
  "previousTarget": {
    "sets": 3,
    "minimum": 35,
    "maximum": 35
  },
  "nextTarget": {
    "sets": 3,
    "minimum": 40,
    "maximum": 40
  },
  "changedVariable": "durationSeconds",
  "idempotencyKey": "enrollmentId:week:3:pushup-session-a:progression_v1"
}
```

- Occurrence chưa bắt đầu tham chiếu quyết định và snapshot `nextTarget`.
- Occurrence đang tập hoặc đã hoàn thành không được thay đổi.
- Chạy lại cùng `idempotencyKey` phải cho cùng một kết quả và không tạo quyết định trùng.
- Khi đổi biến thể tần suất và tạo enrollment mới, baseline được lấy từ `ProgramVersion` mới; lịch sử progression cũ vẫn được giữ để hiển thị.

### 13.9. Ví dụ

Một bài Push-up timer có baseline `3×30 giây` và người dùng luôn đủ điều kiện:

| Tuần | Target |
|---|---|
| 1 | 3×30 giây |
| 2 | 3×35 giây |
| 3 | 3×40 giây |
| 4 | 4×40 giây |
| 5 | 4×45 giây |
| 6 | 4×50 giây |

Nếu tuần 2 chỉ đạt 80%, tuần 3 giữ `3×35 giây`. Nếu tuần 3 sau đó đạt ít nhất 90%, tuần 4 mới áp dụng bước tiếp theo phù hợp với lịch chu kỳ.

---

## 14. Tiêu chí nghiệm thu

1. Không có bài không dụng cụ nào trong 32 lộ trình dùng target số lần.
2. Bài cardio có dụng cụ vẫn chạy timer.
3. Trước mỗi hiệp chỉ phát “3–2–1” và âm báo; không đọc tên bài.
4. Repetition phát “1” ở pha 1, “2” ở pha 2 và chỉ tăng bộ đếm sau khi pha 2 hoàn tất.
5. Timer về 0 hoặc repetition đạt mục tiêu đều tự chuyển sang nghỉ/hiệp/bài tiếp theo.
6. Timer `/bên` chỉ hoàn thành hiệp sau khi cả hai bên kết thúc; chuyển bên không đọc lại tên bài.
7. Kết thúc bài cuối tự lưu completion và mở tổng kết.
8. Pause hoặc chạy nền không làm mất thời gian hay tự bỏ qua trạng thái.
9. Không có hai câu TTS chồng nhau tại ranh giới nghỉ, countdown và bắt đầu bài.
10. Tuần có quyết định `increase` tạo target cao hơn đúng một biến và có `challengeIndex` lớn hơn tuần bình thường trước.
11. Tuần không đạt 90% không tự động tăng độ khó.
12. Tuần 4 và 8 của nhóm đã tập giảm 25–30% planned volume và không bị xem là thất bại progression.
13. Progression không sửa `ProgramVersion`, occurrence đang tập hoặc lịch sử đã hoàn thành.
14. Chạy lại cùng `idempotencyKey` không tạo quyết định hoặc target trùng.
