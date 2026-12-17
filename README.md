# AI Fashion Try-On

> **Thử trang phục trên ảnh cá nhân.** - Dành cho **Người mua sắm** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Trending, Design, E-commerce, Lifestyle`

Thử trang phục trên ảnh cá nhân.

---

## Khi nào sử dụng (When to Use)

- Người dùng gửi ảnh cá nhân và ảnh món đồ (áo, váy, quần, blazer) muốn xem khi mặc lên người sẽ trông như thế nào.
- Người dùng phân vân món đồ có hợp dáng người (quả lê, đồng hồ cát, chữ nhật, tam giác ngược) hay tông da (warm/cool/neutral undertone) của mình không.
- Người dùng muốn phối thêm phụ kiện/giày/túi từ 1 món đồ sẵn có theo hướng **capsule wardrobe** (ít món nhưng mặc được nhiều dịp).
- Người dùng cần tư vấn chọn size (S/M/L/XL hoặc Freesize) dựa trên chiều cao, cân nặng và số đo theo form đồ Việt Nam/Quảng Châu/hàng hiệu.
- **Không dùng khi:** Người dùng chỉ muốn tạo ảnh chân dung khuôn mặt (dùng `ai-avatar` hoặc `ai-headshot`).

## Quy trình thực hiện (Workflow)

1. Phân tích vóc dáng & Tông da (Body-Type & Skin-Tone Fit)
2. Mô phỏng nếp vải & Vật lý trang phục (Garment Draping & Fabric Physics)
3. Gợi ý phối đồ Capsule (Mix-and-Match Suggestions)
4. Tư vấn chọn Size TMĐT Việt Nam (VN E-Commerce Size Advisory)
5. Xử lý lỗi thường gặp (Troubleshooting)

## Tài liệu bên trong

- [skills/ai-fashion-try-on/SKILL.md](./skills/ai-fashion-try-on/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-fashion-try-on/references/templates.md](./skills/ai-fashion-try-on/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-fashion-try-on.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-fashion-try-on/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-fashion-try-on\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-fashion-try-on/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-fashion-try-on/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
