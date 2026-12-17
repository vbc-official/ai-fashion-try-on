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
