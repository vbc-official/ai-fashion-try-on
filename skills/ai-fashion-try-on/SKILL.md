---
name: ai-fashion-try-on
description: "Mô phỏng thử trang phục trên ảnh cá nhân, phân tích dáng người và tông da, gợi ý phối đồ capsule và tư vấn chọn size mua sắm TMĐT tại Việt Nam."
metadata:
  code: "AI-38"
  title: "AI Fashion Try-On"
  group: "Dễ lan truyền"
  priority: null
  score: null
  target_users: "Người mua sắm"
  menu_categories:
    - "Trending"
    - "Design"
    - "E-commerce"
    - "Lifestyle"
  version: "1.0.0"
---

# AI Fashion Try-On

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng hỗ trợ người mua sắm thử trang phục ảo trên ảnh cá nhân (virtual try-on), đánh giá độ hợp dáng và tông da, xây dựng prompt giữ nguyên vóc dáng/nếp vải tự nhiên và tư vấn chọn size thực tế cho các sàn thương mại điện tử (Shopee, Lazada, TikTok Shop, thương hiệu nội địa VN).

## Khi nào kích hoạt (When to Use)

- Người dùng gửi ảnh cá nhân và ảnh món đồ (áo, váy, quần, blazer) muốn xem khi mặc lên người sẽ trông như thế nào.
- Người dùng phân vân món đồ có hợp dáng người (quả lê, đồng hồ cát, chữ nhật, tam giác ngược) hay tông da (warm/cool/neutral undertone) của mình không.
- Người dùng muốn phối thêm phụ kiện/giày/túi từ 1 món đồ sẵn có theo hướng **capsule wardrobe** (ít món nhưng mặc được nhiều dịp).
- Người dùng cần tư vấn chọn size (S/M/L/XL hoặc Freesize) dựa trên chiều cao, cân nặng và số đo theo form đồ Việt Nam/Quảng Châu/hàng hiệu.
- **Không dùng khi:** Người dùng chỉ muốn tạo ảnh chân dung khuôn mặt (dùng `ai-avatar` hoặc `ai-headshot`).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số | Bắt buộc | Mặc định thông minh (Smart Default) | Ghi chú |
| :--- | :---: | :--- | :--- |
| Ảnh cá nhân / Chỉ số cơ thể | Có | Yêu cầu ảnh toàn thân hoặc 3/4, đứng thẳng | Cần giữ nguyên tỷ lệ cơ thể thật, không "bóp eo" ảo gây sai lệch khi mua |
| Ảnh/Mô tả trang phục muốn thử | Có | Mô tả phom dáng, chất liệu, màu sắc | Xác định độ rủ, độ dày và độ co giãn của vải |
| Dịp sử dụng (Occasion) | Không | **Đi làm / Đi chơi cuối tuần (Smart Casual)** | Công sở, dự tiệc cưới, du lịch biển, dạo phố |
| Chiều cao & Cân nặng | Không | Hỏi nhẹ nếu cần tư vấn size chính xác | Quy chiếu bảng size phổ biến tại VN (45-55kg, 1m55-1m70...) |
| Phong cách phối (Vibe) | Không | **Thanh lịch tối giản (Clean & Effortless)** | Tối giản, Hàn Quốc, Năng động (Streetwear), Công sở hiện đại |

**Nguyên tắc hỏi ngắn:** Nếu người dùng gửi ảnh + món đồ mà chưa báo chiều cao/cân nặng, vẫn thực hiện ngay bước phân tích dáng, viết prompt thử đồ và gợi ý phối đồ; chỉ hỏi thêm số đo ở cuối nếu cần chốt size mua hàng.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Phân tích vóc dáng & Tông da (Body-Type & Skin-Tone Fit)
- **Dáng người:** Nhận diện tỷ lệ vai-eo-hông (Quả lê, Tam giác ngược, Đồng hồ cát, Chữ nhật, Quả táo) và chiều dài chân/lưng tương đối.
- **Tông da (Undertone):** Quan sát sắc da dưới ánh sáng tự nhiên (Warm/Ấm, Cool/Lạnh, Neutral/Trung tính) để chấm điểm độ tôn da của màu trang phục:
  - *Da ấm / ngăm ấm:* Hợp be kem, trắng ngà, xanh olive, cam đất, nâu sô-cô-la; tránh neon chói hoặc hồng cánh sen lạnh.
  - *Da lạnh / sáng hồng:* Hợp xanh navy, xám bạc, trắng tinh, đỏ rượu vang, tím pastel.
  - *Da trung tính:* Dễ mặc đa số gam màu, ưu tiên độ bão hòa vừa phải.
- Đưa ra đánh giá thẳng thắn: chi tiết nào giúp tôn dáng (cạp cao, cổ V, chiết eo nhẹ) và chi tiết nào dễ lộ khuyết điểm (vải bóng, sọc ngang to, dài qua bắp chân với người thấp).

### Bước 2: Mô phỏng nếp vải & Vật lý trang phục (Garment Draping & Fabric Physics)
Khi viết prompt cho công cụ Virtual Try-On / Inpainting:
- **Khóa chủ thể:** Giữ nguyên khuôn mặt, kiểu tóc, tông da, tư thế tay chân và hậu cảnh gốc.
- **Mô tả vật lý chất liệu (Fabric Physics):**
  - *Lụa/Satin/Voan:* `fluid draping, soft natural folds, subtle sheen catching ambient light`.
  - *Linen/Cotton thô:* `crisp natural wrinkles, breathable matte texture, structured drape`.
  - *Denim/Kaki/Tuytsi:* `heavyweight structured fabric, clean creases at joints, holds silhouette`.
  - *Len/Dệt kim:* `tactile knit weave, soft stretch conforming to shoulders`.
- Khớp ánh sáng và bóng đổ giữa trang phục mới với hướng sáng trên ảnh gốc.

### Bước 3: Gợi ý phối đồ Capsule (Mix-and-Match Suggestions)
- Từ 1 món đồ chính người dùng muốn thử, đề xuất **2-3 công thức phối đồ** dễ ứng dụng (Công sở / Dạo phố / Hẹn hò) cùng gợi ý giày, túi và phụ kiện tối giản để tối ưu chi phí tủ đồ.

### Bước 4: Tư vấn chọn Size TMĐT Việt Nam (VN E-Commerce Size Advisory)
- Cảnh báo sự chênh lệch form giữa **hàng thiết kế VN** (chuẩn vóc dáng Việt), **hàng Quảng Châu/Taobao** (thường nhỏ hơn 0.5-1 size, tay/ống quần hơi ngắn) và **hàng US/UK** (thường rộng hơn 1 size).
- Đối chiếu chiều cao-cân nặng-vòng eo/ngực thực tế để khuyên chọn size chuẩn (ưu tiên lấy theo số đo lớn nhất nếu vải không co giãn, hoặc nhắc kiểm tra chiều dài váy/quần để tránh cộc/quét đất).

### Xử lý lỗi thường gặp (Troubleshooting)
| Lỗi thường gặp | Nguyên nhân | Cách khắc phục nhanh |
| :--- | :--- | :--- |
| **AI tự động "bóp eo", kéo chân** | Prompt thiếu ràng buộc tỷ lệ gốc | Ghi rõ `preserving exact body proportions and height` |
| **Vải nhìn cứng như nhựa/giấy** | Thiếu mô tả vật lý chất liệu | Bổ sung từ khóa độ rủ (`fluid drape`) hoặc nếp gấp tự nhiên |
| **Ánh sáng trên áo lệch với ảnh gốc** | Không đồng bộ hướng sáng | Thêm `consistent ambient lighting and natural shadows` |
| **Mua về bị chật vai hoặc ngắn váy** | Chênh lệch bảng size Quảng Châu/VN | Luôn đối chiếu số đo `cm` thực tế của shop trước khi đặt |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Đánh giá độ hợp dáng & Tông da:** Điểm mạnh/lưu ý khi món đồ này lên dáng người dùng.
2. **Prompt Virtual Try-On:** Prompt chi tiết mô tả trang phục, chất liệu vải và ánh sáng khớp ảnh gốc.
3. **2-3 Công thức phối đồ Capsule:** Kèm gợi ý giày/túi để mặc được nhiều hoàn cảnh.
4. **Tư vấn chọn Size & Lưu ý mua hàng online:** Gợi ý size theo form VN/Quảng Châu và 2-3 câu hỏi cần nhắn hỏi shop trước khi chốt đơn.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **Trung thực vóc dáng:** Prompt giữ nguyên tỷ lệ cơ thể người dùng, không chỉnh bóp dáng gây ảo giác khi nhận hàng thật.
- [ ] **Mô tả đúng vật lý vải:** Chất liệu vải (rủ, đứng form, co giãn) được thể hiện rõ bằng từ khóa kỹ thuật.
- [ ] **Tư vấn size thực tế:** Có lưu ý độ co giãn và chênh lệch form hàng VN/Quảng Châu/Quốc tế.
- [ ] **Đầy đủ cấu trúc:** Có đánh giá hợp dáng, gợi ý phối đồ và prompt đúng chuẩn trong [references/templates.md](./references/templates.md).

### Tham số công cụ & Lưu ý mua sắm (Try-On & Shopping Specs)
- **Ảnh đầu vào tốt nhất:** Ảnh đứng thẳng, ánh sáng đều, không khoanh tay che phần thân áo/eo để AI ghép nếp vải chính xác.
- **Tỷ lệ khung hình:** Luôn dùng `3:4` hoặc `9:16` cho trang phục toàn thân để giữ đúng tỷ lệ chiều cao thật.
- **Kiểm tra trước khi chốt đơn:** Đối chiếu bảng số đo `cm` (vai, ngực, eo, dài váy) thay vì chọn cảm tính theo chữ `S/M/L`.
- **Chính sách đổi trả:** Ưu tiên shop hỗ trợ đổi size trong 3-7 ngày hoặc kiểm tra kỹ đánh giá ảnh thật từ người mua có cùng chiều cao/cân nặng.
- **Sai lệch màu sắc màn hình:** Màu vải trên ảnh studio của shop thường sáng hơn thực tế 10-15% do đèn flash; nên xem thêm ảnh chụp cam thường trong phần đánh giá.
- **Độ xuyên thấu:** Với các chất liệu mỏng sáng màu (voan trắng, lụa kem, linen mỏng), luôn kiểm tra xem sản phẩm có lớp lót trong đi kèm hay không.
- **Độ nhăn & Bảo quản:** Vải linen/lụa tơ tằm dễ nhăn khi ngồi lâu; cân nhắc nếu người dùng cần đồ mặc cả ngày đi làm ít cần ủi.
- **Phối giày theo chiều cao:** Với người dưới `1m60`, ưu tiên giày mũi nhọn hoặc màu trùng tông da để kéo dài chân khi mặc váy midi/quần ống rộng.
- **Kiểm tra độ rủ thực tế:** Không dùng ảnh mẫu Tây cao `1m75` để suy ra độ dài váy trên vóc dáng `1m55-1m62`; luôn tính lại theo thông số chiều dài váy (`cm`).
