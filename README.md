# AI Presentation

> **EN:** Create slide decks from outlines or documents | **VI:** Tạo slide thuyết trình từ dàn ý hoặc tài liệu
> **Target Users / Đối tượng:** Students, Businesses / Sinh viên, doanh nghiệp | **Group:** Priority #8 (AI Presentation) | **Categories:** `Popular, Design, Documents, Education`

Create slide decks from outlines or documents. Tạo slide thuyết trình từ dàn ý hoặc tài liệu.

---

## When to Use / Khi nào sử dụng

- Người dùng muốn chuyển đổi bài tiểu luận, khóa luận, báo cáo kinh doanh, proposal hoặc tài liệu PDF/Word thành deck thuyết trình.
- Người dùng cần xây dựng slide pitch deck, báo cáo kết quả quý (QBR), bài giảng đào tạo nội bộ hoặc thuyết trình môn học.
- Người dùng có sẵn nội dung nhưng slide bị "tường chữ" (wall of text), thiếu điểm nhấn thị giác hoặc không biết chọn biểu đồ nào cho số liệu.
- Học sinh/sinh viên cần dàn ý thuyết trình nhóm có phân công thời lượng nói rõ ràng cho từng thành viên.
- Không dùng khi người dùng chỉ cần viết bài văn xuôi dài hoặc xuất trực tiếp file `.pptx` nhị phân phức tạp mà không cần thiết kế cấu trúc nội dung trước.

## Workflow / Quy trình thực hiện

1. Xác định xương sống câu chuyện (Storyline Framing)
2. Phân bổ nhịp độ & Quy tắc 1-Ý / 6x6
3. Chọn Layout Taxonomy phù hợp cho từng slide
4. Thiết kế thị giác & Độ tương phản (Visual Hierarchy & Contrast)
5. Viết Speaker Notes & Canh thời gian (Timing)
6. Kiểm tra Lỗi Phổ Biến Trước Khi Trình Chiếu

## Inside This Skill / Tài liệu bên trong

- [skills/ai-presentation/SKILL.md](./skills/ai-presentation/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-presentation/references/templates.md](./skills/ai-presentation/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-presentation.git
```

### Antigravity (Plugin)
Copy `ai-presentation/` into your plugins directory / Chép thư mục `ai-presentation/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-presentation\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-presentation/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-presentation/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-presentation/SKILL.md` and bilingual templates in `skills/ai-presentation/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng muốn chuyển đổi bài tiểu luận, khóa luận, báo cáo kinh doanh, proposal hoặc tài liệu PDF/Word thành deck thuyết trình"*
- *"Người dùng cần xây dựng slide pitch deck, báo cáo kết quả quý (QBR), bài giảng đào tạo nội bộ hoặc thuyết trình môn học"*
- *"Người dùng có sẵn nội dung nhưng slide bị "tường chữ" (wall of text), thiếu điểm nhấn thị giác hoặc không biết chọn biểu đồ nào cho số liệu"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
