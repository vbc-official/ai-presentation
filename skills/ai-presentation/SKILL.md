---
name: ai-presentation
description: Tạo bộ slide thuyết trình chuyên nghiệp từ dàn ý, tài liệu thô hoặc ý tưởng ban đầu với cấu trúc kể chuyện SCQA/Pyramid Principle, bố cục đa dạng, speaker notes và chuẩn thị giác.
metadata:
  code: AI-07
  title: "AI Presentation"
  group: "Tiềm năng"
  priority: 8
  target_users: "Sinh viên, doanh nghiệp"
  score: 5
  menu_categories: ["Popular", "Design", "Documents", "Education"]
  version: "1.0.0"
---

# AI Presentation - Thiết Kế Dàn Ý & Nội Dung Slide Thuyết Trình

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Biến tài liệu dài, báo cáo thô hoặc ý tưởng rời rạc thành bộ slide mạch lạc, thuyết phục, sẵn sàng đưa vào PowerPoint, Google Slides, Canva hoặc Marp/Reveal.js.

## Khi nào kích hoạt (When to Use)
- Người dùng muốn chuyển đổi bài tiểu luận, khóa luận, báo cáo kinh doanh, proposal hoặc tài liệu PDF/Word thành deck thuyết trình.
- Người dùng cần xây dựng slide pitch deck, báo cáo kết quả quý (QBR), bài giảng đào tạo nội bộ hoặc thuyết trình môn học.
- Người dùng có sẵn nội dung nhưng slide bị "tường chữ" (wall of text), thiếu điểm nhấn thị giác hoặc không biết chọn biểu đồ nào cho số liệu.
- Học sinh/sinh viên cần dàn ý thuyết trình nhóm có phân công thời lượng nói rõ ràng cho từng thành viên.
- Không dùng khi người dùng chỉ cần viết bài văn xuôi dài hoặc xuất trực tiếp file `.pptx` nhị phân phức tạp mà không cần thiết kế cấu trúc nội dung trước.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)
Nếu người dùng chưa cung cấp đủ thông tin, hỏi tối đa 3 câu ngắn gọn hoặc áp dụng ngay **Smart Defaults** và ghi chú rõ giả định:

| Thông tin | Bắt buộc? | Smart Default nếu thiếu |
| :--- | :---: | :--- |
| Chủ đề / Tài liệu nguồn | Có | Yêu cầu người dùng dán dàn ý, văn bản hoặc tóm tắt mục tiêu |
| Đối tượng người nghe (Audience) | Không | Lãnh đạo/Khách hàng (nếu doanh nghiệp) hoặc Giảng viên/Hội đồng (nếu học thuật) |
| Thời lượng & Số lượng slide | Không | 10-12 slide cho bài nói 10-15 phút (~1-1.5 phút/slide) |
| Mục tiêu hành động (CTA) | Không | Thuyết phục phê duyệt đề xuất hoặc tổng kết kiến thức cốt lõi |
| Tỷ lệ khung hình & Tone | Không | Widescreen 16:9; Tone chuyên nghiệp, súc tích, hướng dữ liệu |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Xác định xương sống câu chuyện (Storyline Framing)
- Áp dụng **SCQA** (*Situation* → *Complication* → *Question* → *Answer*) cho 2 slide mở đầu để kéo sự chú ý ngay lập tức:
  - *Situation*: Bối cảnh thực tế mà người nghe đều đồng thuận.
  - *Complication*: Vấn đề, rủi ro hoặc cơ hội mới khiến hiện trạng không thể giữ nguyên.
  - *Question*: Câu hỏi chiến lược mà bài thuyết trình sẽ trả lời.
  - *Answer*: Giải pháp hoặc luận điểm trung tâm.
- Tổ chức toàn bộ các slide thân bài theo **Pyramid Principle** (Nguyên lý Kim tự tháp):
  - Đưa kết luận quan trọng nhất lên tiêu đề slide dưới dạng **Action Title** (một câu hoàn chỉnh có chủ ngữ + động từ + kết quả, không dùng tiêu đề danh từ chung chung).
  - Bên dưới chỉ giữ 2-4 luận điểm hoặc bằng chứng dữ liệu hỗ trợ trực tiếp cho tiêu đề đó.

### Bước 2: Phân bổ nhịp độ & Quy tắc 1-Ý / 6x6
- **1-Idea-Per-Slide**: Mỗi slide chỉ truyền tải đúng 1 thông điệp cốt lõi. Nếu một slide có 2 ý lớn ngang hàng, tách thành 2 slide riêng biệt.
- **Quy tắc 6x6**: Tối đa 6 gạch đầu dòng mỗi slide, mỗi dòng tối đa 6-8 từ (ngoại trừ trích dẫn nguyên văn hoặc công thức).
- **Cô đọng văn xuôi**: Chuyển mọi đoạn văn dài thành cụm từ khóa, thẻ số liệu nổi bật (*Big Number*) hoặc sơ đồ quan hệ.

### Bước 3: Chọn Layout Taxonomy phù hợp cho từng slide
Luân phiên sử dụng tối thiểu 3-4 loại layout trong một deck theo bảng chuẩn:

| Loại Layout | Khi nào sử dụng | Thành phần thị giác khuyến nghị |
| :--- | :--- | :--- |
| **Title Slide** | Mở đầu bộ slide | Tên đề tài (≤10 từ), phụ đề giá trị, tên người trình bày & ngày |
| **Agenda / Roadmap** | Giới thiệu cấu trúc bài nói | 3-5 chặng đánh số thứ tự, làm nổi bật phần đang nói |
| **2-Column Comparison** | So sánh Trước/Sau, Vấn đề/Giải pháp | Hai cột đối xứng, icon phân biệt, màu nhấn cho phương án đề xuất |
| **Data Chart / Big Number** | Chứng minh bằng số liệu | Line (xu hướng), Bar/Column (so sánh), Pie/Donut (≤4 phần), Waterfall (tăng/giảm) |
| **Timeline / Process** | Lộ trình triển khai hoặc quy trình | Trục ngang 3-5 mốc thời gian kèm kết quả đầu ra (*Deliverable*) mỗi mốc |
| **Summary / CTA** | Kết thúc bài thuyết trình | Tóm tắt 3 điểm đọng lại (*Key Takeaways*) + Hành động tiếp theo (Ai - Làm gì - Khi nào) |

### Bước 4: Thiết kế thị giác & Độ tương phản (Visual Hierarchy & Contrast)
- **Quy tắc màu 60-30-10**: 60% màu nền trung tính (trắng/xám rất nhạt hoặc xanh đen đậm), 30% màu chữ/khối phụ, 10% màu nhấn (*Accent Color*) dành riêng cho số liệu hoặc từ khóa quan trọng.
- **Chuẩn tiếp cận (WCAG AA ≥ 4.5:1)**: Tránh đặt chữ xám nhạt trên nền trắng, chữ vàng trên nền sáng, hoặc chữ trực tiếp lên ảnh nền mà không có lớp phủ tối/sáng (*overlay* 60-80%).
- **Phân cấp cỡ chữ**: Tiêu đề slide 28-36pt (Bold), Tiêu đề khối 20-24pt, Nội dung 18-22pt, Chú thích nguồn dữ liệu ≥ 12-14pt.

### Bước 5: Viết Speaker Notes & Canh thời gian (Timing)
- Với mỗi slide, viết lời dẫn theo văn nói tự nhiên (giải thích ngữ cảnh và câu chuyện đằng sau số liệu, **không** đọc lặp lại nguyên văn chữ trên slide).
- Ghi rõ mốc thời gian dự kiến cho từng slide (ví dụ `[01:15]`) và thêm một câu **Transition** ở cuối để nối mượt sang slide kế tiếp.
- Tham khảo phân bổ thời lượng chuẩn theo độ dài bài thuyết trình:
  - **5 phút (5-7 slide)**: Mở đầu SCQA 45s → Vấn đề & Bằng chứng 1m30s → Giải pháp 1m45s → Kết luận & CTA 1m.
  - **10-15 phút (10-12 slide)**: Mở đầu 1m30s → Phân tích 3m → Giải pháp & So sánh 4m → Lộ trình 2m → Tổng kết & Q&A 2-3m.
  - **30 phút (18-22 slide)**: Chia thành 3 chương rõ ràng, cứ sau mỗi 5-6 slide có 1 slide chuyển chương (*Section Divider*) để giữ nhịp tập trung.

### Bước 6: Kiểm tra Lỗi Phổ Biến Trước Khi Trình Chiếu
- **Bẫy "Đọc Slide"**: Nếu speaker notes giống >50% chữ trên slide, cần rút gọn chữ trên slide xuống chỉ còn từ khóa.
- **Bẫy "Biểu đồ quá tải"**: Loại bỏ đường lưới (*gridlines*) đậm, khung viền thừa (*chartjunk*) và chỉ dán nhãn dữ liệu (*data labels*) cho điểm quan trọng nhất.
- **Bẫy "Thiếu Q&A Buffer"**: Luôn chuẩn bị 2-3 *Appendix Slides* (số liệu chi tiết, bảng ngân sách, kiến trúc kỹ thuật) đặt sau slide CTA để trả lời câu hỏi xoáy của hội đồng/khách hàng.

## Cấu trúc đầu ra (Output Deliverable Blueprint)
Trình bày kết quả theo thứ tự sau để người dùng dễ đọc và copy ngay vào công cụ làm slide:
1. **Tóm tắt chiến lược Deck**: Đối tượng người nghe, Thông điệp cốt lõi (1 câu), Cấu trúc SCQA, Tổng thời lượng, Bảng màu (mã Hex) & Cặp Font gợi ý.
2. **Mục lục nhanh (Slide Map)**: Bảng tổng hợp `Slide # | Action Title | Layout | Thời lượng`.
3. **Chi tiết từng Slide (Slide-by-Slide Blueprint)**:
   - **Slide N - [Action Title dạng kết luận]**
   - **Layout**: (ví dụ: *2-Column Comparison*)
   - **Nội dung trên slide (On-slide Copy)**: Bullet ngắn chuẩn 6x6 hoặc bảng/số liệu.
   - **Gợi ý hình ảnh / Biểu đồ (Visual Prompt)**: Mô tả ảnh minh họa, icon hoặc loại biểu đồ cần vẽ.
   - **Speaker Notes (`[MM:SS]`)**: Lời thoại trình bày + câu chuyển ý.
4. **Gợi ý xuất file / Prompt minh họa**: Cung cấp thêm mã Markdown (chuẩn Marp) hoặc prompt tạo ảnh nền nếu người dùng yêu cầu.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)
Trước khi trả kết quả cuối cùng, tự kiểm tra toàn bộ các tiêu chí sau:
- [ ] Tiêu đề mỗi slide là *Action Title* (nêu thông điệp/kết luận), không phải tiêu đề chung chung (tránh ghi "Giới thiệu", "Số liệu", "Kết luận").
- [ ] Không có slide nào vi phạm quy tắc 6x6 hoặc chứa đoạn văn dài quá 40 từ trên bề mặt slide.
- [ ] Có ít nhất 3 loại layout khác nhau được luân phiên để tránh nhàm chán thị giác.
- [ ] Mọi biểu đồ gợi ý đều khớp với bản chất dữ liệu và có chú thích đơn vị/nguồn giả định rõ ràng.
- [ ] Độ tương phản màu sắc và cỡ chữ được đề xuất đạt chuẩn dễ đọc khi chiếu máy chiếu.
- [ ] Tổng thời gian trong Speaker Notes khớp với thời lượng mục tiêu của bài thuyết trình.
- [ ] Đã tham chiếu và áp dụng đúng cấu trúc từ [references/templates.md](./references/templates.md).
