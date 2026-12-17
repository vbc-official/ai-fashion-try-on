#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-fashion-try-on",
  "title": "AI Fashion Try-On - Preview outfits virtually on personal photos | Thử trang phục trên ảnh cá nhân",
  "description": "Preview outfits virtually on personal photos. Thử trang phục trên ảnh cá nhân. Target: Shoppers / Người mua sắm.",
  "prompts": [
    "Người dùng gửi ảnh cá nhân và ảnh món đồ (áo, váy, quần, blazer) muốn xem khi mặc lên người sẽ trông như thế nào",
    "Người dùng phân vân món đồ có hợp dáng người (quả lê, đồng hồ cát, chữ nhật, tam giác ngược) hay tông da (warm/cool/neutral undertone) của mình không",
    "Người dùng muốn phối thêm phụ kiện/giày/túi từ 1 món đồ sẵn có theo hướng capsule wardrobe (ít món nhưng mặc được nhiều dịp)"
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
