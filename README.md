# AI Fashion Try-On

> **EN:** Preview outfits virtually on personal photos | **VI:** Thử trang phục trên ảnh cá nhân
> **Target Users / Đối tượng:** Shoppers / Người mua sắm | **Group:** Dễ lan truyền | **Categories:** `Trending, Design, E-commerce, Lifestyle`

Preview outfits virtually on personal photos. Thử trang phục trên ảnh cá nhân.

---

## When to Use / Khi nào sử dụng

- Người dùng gửi ảnh cá nhân và ảnh món đồ (áo, váy, quần, blazer) muốn xem khi mặc lên người sẽ trông như thế nào.
- Người dùng phân vân món đồ có hợp dáng người (quả lê, đồng hồ cát, chữ nhật, tam giác ngược) hay tông da (warm/cool/neutral undertone) của mình không.
- Người dùng muốn phối thêm phụ kiện/giày/túi từ 1 món đồ sẵn có theo hướng **capsule wardrobe** (ít món nhưng mặc được nhiều dịp).
- Người dùng cần tư vấn chọn size (S/M/L/XL hoặc Freesize) dựa trên chiều cao, cân nặng và số đo theo form đồ Việt Nam/Quảng Châu/hàng hiệu.
- **Không dùng khi:** Người dùng chỉ muốn tạo ảnh chân dung khuôn mặt (dùng `ai-avatar` hoặc `ai-headshot`).

## Workflow / Quy trình thực hiện

1. Phân tích vóc dáng & Tông da (Body-Type & Skin-Tone Fit)
2. Mô phỏng nếp vải & Vật lý trang phục (Garment Draping & Fabric Physics)
3. Gợi ý phối đồ Capsule (Mix-and-Match Suggestions)
4. Tư vấn chọn Size TMĐT Việt Nam (VN E-Commerce Size Advisory)
5. Xử lý lỗi thường gặp (Troubleshooting)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-fashion-try-on/SKILL.md](./skills/ai-fashion-try-on/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-fashion-try-on/references/templates.md](./skills/ai-fashion-try-on/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-fashion-try-on.git
```

### Antigravity (Plugin)
Copy `ai-fashion-try-on/` into your plugins directory / Chép thư mục `ai-fashion-try-on/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-fashion-try-on\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-fashion-try-on/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-fashion-try-on/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-fashion-try-on/SKILL.md` and bilingual templates in `skills/ai-fashion-try-on/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng gửi ảnh cá nhân và ảnh món đồ (áo, váy, quần, blazer) muốn xem khi mặc lên người sẽ trông như thế nào"*
- *"Người dùng phân vân món đồ có hợp dáng người (quả lê, đồng hồ cát, chữ nhật, tam giác ngược) hay tông da (warm/cool/neutral undertone) của mình không"*
- *"Người dùng muốn phối thêm phụ kiện/giày/túi từ 1 món đồ sẵn có theo hướng capsule wardrobe (ít món nhưng mặc được nhiều dịp)"*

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
