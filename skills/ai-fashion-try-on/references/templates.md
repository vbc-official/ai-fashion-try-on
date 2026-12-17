# AI Fashion Try-On - Templates & Worked Example

Tài liệu cung cấp các mẫu prompt mô phỏng thử đồ giữ nguyên vóc dáng thật, khung tư vấn phối đồ capsule và ví dụ thực tế cho người mua sắm tại Việt Nam.

---

## Template 1: Virtual Try-On Prompt (Giữ nguyên chủ thể & Vật lý vải)

```text
[Positive Prompt]
Virtual try-on fashion photograph keeping the exact same person, face, hairstyle, skin tone, body proportions, pose, and background from the original photo. Replace only the outfit with [MÔ TẢ TRANG PHỤC: e.g., a tailored cream linen blazer over a fitted white rib-knit top and high-waisted wide-leg beige trousers]. [VẬT LÝ VẢI: e.g., Crisp natural linen texture with realistic subtle creases at the elbows, fluid wide-leg drape falling naturally to the ankles]. Consistent ambient lighting and natural shadow casting matching the original scene, photorealistic, high-resolution --ar 3:4

[Negative Prompt]
altered face, slimmed waist, distorted body proportions, stiff plastic clothing, floating fabric, mismatched lighting, extra buttons, merged fingers, blurry garment texture, watermark
```

---

## Template 2: Khung tư vấn chọn Size TMĐT Việt Nam

- **Bước 1 (Xác định nguồn form):**
  - *Hàng thiết kế nội địa VN:* Chuẩn form người Việt (`S`: 43-48kg, `M`: 49-54kg, `L`: 55-60kg tùy chiều cao).
  - *Hàng Quảng Châu / Order:* Thường nhỏ hơn 0.5-1 size, phần vai và chiều dài tay/quần hơi ngắn với người cao >1m65.
  - *Hàng US / UK / Zara / H&M:* Thường rộng hơn 1 size so với form Á, cần kiểm tra bảng đo `cm` thay vì chỉ nhìn chữ `S/M/L`.
- **Bước 2 (Quy tắc vải không co giãn):** Luôn chọn size theo **vòng đo lớn nhất** (ngực với áo/đầm suông; eo/mông với quần tây/chân váy).
- **Bước 3 (Câu hỏi nhắn shop trước khi đặt):** *"Shop ơi, mẫu này vải có co giãn không ạ? Mình cao [X], nặng [Y], eo [Z] cm mặc size [S/M/L] có bị kích vai hoặc dài quá mắt cá chân không?"*

---

## Template 3: Capsule Outfit Mix-and-Match Prompt (Thử nguyên set công sở / dạo phố)

```text
[Positive Prompt]
Full-body virtual try-on fashion photo keeping the exact person, facial features, skin undertone, and natural height proportions from the reference image. Dressed in a minimalist capsule outfit: [ÁO: e.g., tucked-in ivory silk blouse] paired with [QUẦN/VÁY: e.g., high-waisted charcoal tailored trousers] and [PHỤ KIỆN: e.g., slim black leather belt, pointed-toe slingback heels, structured leather tote]. Natural fabric folds at the waist and knees, realistic daylight shadows matching the street background --ar 3:4

[Negative Prompt]
altered body shape, elongated legs, floating accessories, mismatched shoe perspective, plastic fabric sheen, watermark
```

---

## Ví dụ hoàn chỉnh (Worked Vietnamese Example)

**Yêu cầu người dùng:** *"Mình nữ, cao 1m58, nặng 52kg, dáng quả lê (vai nhỏ, hông và đùi hơi to), da ngăm ấm. Muốn thử chiếc đầm sơ mi lụa xanh olive dáng chữ A dài qua gối để đi làm và đi cà phê cuối tuần."*

### 1. Phân tích độ hợp dáng & Tông da
- **Dáng quả lê:** Đầm sơ mi dáng **chữ A có đai thắt nhẹ ở eo cao** là lựa chọn rất tôn dáng - phần tùng váy xòe nhẹ che khéo hông/đùi, cổ sơ mi mở chữ V giúp phần thân trên trông thanh thoát hơn.
- **Tông da ngăm ấm:** Màu **xanh olive (xanh rêu trầm)** cực kỳ nịnh da ấm, tạo cảm giác sang trọng và sạch sẽ hơn màu pastel nhạt.
- **Lưu ý chiều dài:** Với chiều cao `1m58`, váy dài vừa qua gối (~98-102 cm) là đẹp nhất; tránh dài tới mắt cá sẽ làm giảm chiều cao.

### 2. Prompt Virtual Try-On

```text
Virtual try-on photograph preserving the exact Vietnamese woman's face, warm tan skin tone, natural 158cm petite pear-shaped proportions, pose, and background. She is wearing an olive-green silk-blend A-line midi shirt dress ending just below the knees, V-neck open collar, rolled three-quarter sleeves, and a matching fabric waist tie. Fluid silk draping with soft natural folds over the hips and gentle sheen catching ambient daylight. Photorealistic, consistent lighting --ar 3:4
```

### 3. Gợi ý phối đồ Capsule (1 đầm - 2 dịp)
- **Đi làm:** Kết hợp giày slingback mũi nhọn màu kem + túi tote da tối giản + đồng hồ dây mảnh.
- **Đi cà phê cuối tuần:** Tháo nhẹ đai eo hoặc thắt lơi, đi sneaker trắng đế thấp + túi cói/túi đeo chéo nhỏ.
- **Dự tiệc nhẹ / Hẹn hò tối:** Thêm khuyên tai ngọc trai nhỏ, đổi sang sandal quai mảnh màu nude/vàng đồng.

### 4. Tư vấn chọn Size (1m58 - 52kg)
- Nếu mua hàng thiết kế VN: ưu tiên **Size M** (vì lụa ít co giãn, cần thoải mái phần hông). Nếu là hàng Quảng Châu form nhỏ, cân nhắc **Size L** và nhắn shop đo chính xác chiều dài váy (khuyên dưới `105 cm`).
- Kiểm tra thêm phần lót trong (váy lụa mỏng cần có lớp lót lụa habotai để không bị lộ viền nội y dưới nắng).
