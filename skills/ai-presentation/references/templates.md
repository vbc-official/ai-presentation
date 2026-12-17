# Tài liệu tham chiếu & Mẫu ứng dụng — AI Presentation

Tài liệu này cung cấp các khung mẫu sẵn sàng sao chép và ví dụ minh họa hoàn chỉnh bằng tiếng Việt cho kỹ năng `ai-presentation`.

## 1. Template Khung SCQA & Pyramid cho Deck 10 Slide

```markdown
## Chiến lược Deck
- **Đối tượng**: [Lãnh đạo / Khách hàng / Hội đồng]
- **Thông điệp cốt lõi (Core Message)**: [1 câu duy nhất tóm tắt giá trị]
- **SCQA**:
  - **S (Situation)**: Bối cảnh hiện tại ai cũng đồng ý
  - **C (Complication)**: Vấn đề/biến động khiến hiện trạng không còn ổn
  - **Q (Question)**: Câu hỏi trọng tâm cần giải đáp ngay
  - **A (Answer)**: Giải pháp/đề xuất chính của bài thuyết trình

## Phân bổ 10 Slide chuẩn
1. **Title Slide**: Tên đề tài + Giá trị cốt lõi + Người trình bày
2. **SCQA Hook**: Bối cảnh & Vấn đề cấp bách (Big Number)
3. **Agenda**: 3–4 trụ cột nội dung chính
4. **Phân tích nguyên nhân (Data Chart)**: Biểu đồ chứng minh vấn đề
5. **Giải pháp tổng quan (3-Column / Diagram)**: Đề xuất giải pháp
6. **So sánh phương án (2-Column Comparison)**: Hiện tại vs Đề xuất
7. **Bằng chứng / Case Study (Big Number + Quote)**: Kết quả thực tế
8. **Lộ trình triển khai (Timeline)**: Giai đoạn 1 → 2 → 3
9. **Nguồn lực & Rủi ro (Table)**: Ngân sách, nhân sự, phương án giảm thiểu
10. **Summary & CTA**: 3 điểm nhớ + Quyết định cần phê duyệt hôm nay
```

## 2. Template Chi Tiết Một Slide (Copy-Ready Blueprint)

```markdown
### Slide [Số]: [Action Title — Viết thành 1 câu kết luận ngắn]
- **Layout**: [Title / Agenda / 2-Column / Data Chart / Timeline / Summary-CTA]
- **Màu nhấn & Tương phản**: Nền `#FFFFFF`, Chữ `#1E293B`, Nhấn `#2563EB`
- **Nội dung trên slide (≤6 dòng, ≤6–8 từ/dòng)**:
  - **Điểm 1**: ...
  - **Điểm 2**: ...
  - **Điểm 3**: ...
- **Visual / Chart Spec**: [Loại biểu đồ hoặc mô tả ảnh/icon cần đặt bên phải/trái]
- **Speaker Notes `[01:15]`**:
  > "Mở đầu ý... [giải thích chi tiết số liệu mà không đọc y nguyên chữ trên slide]. Chuyển sang slide sau: Vậy chúng ta triển khai điều này như thế nào?"
```

## 3. Ví dụ hoàn chỉnh (Worked Vietnamese Example)

**Đề bài**: Sinh viên hoặc trưởng nhóm sản phẩm thuyết trình đề xuất *"Ứng dụng AI tự động hóa chăm sóc khách hàng cho doanh nghiệp bán lẻ vừa và nhỏ (SME)"* (thời lượng 10 phút).

### Tóm tắt chiến lược
- **Đối tượng**: Ban giám đốc doanh nghiệp bán lẻ (30–100 nhân sự).
- **SCQA**: Doanh nghiệp đang tăng trưởng đơn hàng online (S), nhưng 42% tin nhắn khách hàng ngoài giờ bị phản hồi chậm dẫn đến rớt đơn (C). Làm sao tăng tốc độ phản hồi mà không phình quỹ lương CSKH? (Q) → Triển khai AI Chatbot kết hợp nhân viên xử lý ca khó giúp giảm 60% thời gian chờ trong 30 ngày (A).
- **Bảng màu**: Nền Trắng `#F8FAFC`, Chữ Xám đậm `#0F172A`, Nhấn Xanh dương `#0284C7` (độ tương phản > 7:1).

### Trích xuất 3 Slide tiêu biểu

#### Slide 2: 42% khách hàng rời bỏ giỏ hàng nếu phải chờ phản hồi quá 15 phút
- **Layout**: `Data Chart` (Biểu đồ cột ngang bên trái + Big Number `42%` bên phải)
- **Nội dung trên slide**:
  - Giờ cao điểm (20h–23h): lượng inbox tăng gấp 3 lần.
  - Thời gian phản hồi trung bình hiện tại: **47 phút**.
  - Tổn thất ước tính: **~180 triệu VNĐ/tháng** đơn hàng bị hủy.
- **Visual / Chart Spec**: Bar chart so sánh tỷ lệ chốt đơn theo thời gian phản hồi (<5 phút, 5–15 phút, >15 phút). Tô màu nhấn `#0284C7` cho cột `<5 phút`.
- **Speaker Notes `[01:00]`**:
  > "Anh/chị nhìn vào cột đầu tiên: khi chúng ta trả lời trong vòng 5 phút, tỷ lệ chốt đơn đạt mức cao nhất. Nhưng thực tế hiện nay vào buổi tối, đội ngũ trực ca chỉ đáp ứng được sau 47 phút. Con số 42% bên phải chính là tỷ lệ khách hàng rời đi sang đối thủ. Vậy giải pháp nào giúp trực 24/7 mà không tăng gấp đôi nhân sự?"

#### Slide 6: Mô hình Hybrid AI + Nhân sự giúp giảm 55% chi phí vận hành
- **Layout**: `2-Column Comparison`
- **Nội dung trên slide**:
  - **Cột Trái — Quy trình cũ (100% thủ công)**: Trực ca tối tốn kém; Trả lời lặp lại câu hỏi giá/ship; Quá tải dịp Sale lớn.
  - **Cột Phải — Mô hình Hybrid AI (Đề xuất)**: AI xử lý 80% câu hỏi lặp lại 24/7; Tự động đẩy ca phức tạp cho nhân viên; Chi phí vận hành giảm **55%**.
- **Visual / Chart Spec**: Hai thẻ bo góc, cột trái viền xám nhạt, cột phải viền xanh nhấn `#0284C7` kèm icon khiên/tên lửa.
- **Speaker Notes `[01:30]`**:
  > "AI không thay thế hoàn toàn nhân viên CSKH mà đóng vai trò tuyến đầu lọc 80% câu hỏi cơ bản như kiểm tra size, phí ship. Nhờ vậy, nhân sự hiện tại có thể tập trung toàn lực chốt các đơn hàng giá trị cao hoặc xử lý khiếu nại."
