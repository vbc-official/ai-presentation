import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-presentation",
  "title": "AI Presentation - Create slide decks from outlines or documents | Tạo slide thuyết trình từ dàn ý hoặc tài liệu",
  "description": "Create slide decks from outlines or documents. Tạo slide thuyết trình từ dàn ý hoặc tài liệu. Target: Students, Businesses / Sinh viên, doanh nghiệp.",
  "prompts": [
    "Người dùng muốn chuyển đổi bài tiểu luận, khóa luận, báo cáo kinh doanh, proposal hoặc tài liệu PDF/Word thành deck thuyết trình",
    "Người dùng cần xây dựng slide pitch deck, báo cáo kết quả quý (QBR), bài giảng đào tạo nội bộ hoặc thuyết trình môn học",
    "Người dùng có sẵn nội dung nhưng slide bị \"tường chữ\" (wall of text), thiếu điểm nhấn thị giác hoặc không biết chọn biểu đồ nào cho số liệu"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
