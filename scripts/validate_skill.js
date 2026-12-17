#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
