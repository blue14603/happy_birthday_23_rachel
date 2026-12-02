# 🎬 Khuê: The Movie

Quà sinh nhật dạng web tĩnh, gồm 3 phần:
1. **Intro**: đèn bàn nhảy lên chữ "I", bị nảy lên trời, rồi đội mũ sinh nhật bay xuống kèm banner.
2. **Phòng chiếu phim xưa**: rèm nhung kéo ra, tường treo khung vàng và dải phim. Chạm vào ảnh thì ảnh phóng to rồi lật ra mặt sau. Bấm máy hát để mở December Mixtape trên Spotify.
3. **The End**: xem hết các ảnh thì mở được lá thư dài, chạy chậm như credits cuối phim.

## 1. Tùy chỉnh nội dung

Chỉ cần sửa **`config.js`**:
- `scenes`: 10 khung hình. Khung (`gold`/`film`) và tỉ lệ (`portrait`/`landscape`/`square`) đã chọn sẵn. Bạn bỏ ảnh vào `images/scene-01.jpg` … `scene-10.jpg` và viết 2–3 câu vào `text`.
- `songs`: link Spotify của từng bài (trên Spotify bấm Chia sẻ → Sao chép liên kết bài hát).
- `finale.letter`: lá thư cuối. Để trống một dòng (`\n\n`) là sang đoạn mới.
- `introAnimation`, `room`, `lockUntilBirthday`, …

> Mẹo: nén ảnh xuống khoảng 1200px, dưới 500KB. Tên file phân biệt hoa thường (`1.JPG` khác `1.jpg`).
> Ảnh lệch tỉ lệ với khung vẫn dùng được, ảnh sẽ tự cắt cho vừa.

## 2. Xem thử trên máy

Mở thẳng file `index.html` bằng trình duyệt là xem được, hoặc chạy:

```bash
python3 -m http.server
```

rồi vào http://localhost:8000

## 3. Đưa lên GitHub Pages

1. Tạo một repo mới trên GitHub (ví dụ `happy-birthday`). Repo phải để **Public** nếu bạn dùng tài khoản miễn phí.
2. Đẩy code lên:
   ```bash
   git init
   git add .
   git commit -m "Birthday gift"
   git branch -M main
   git remote add origin https://github.com/<username>/happy-birthday.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages** → mục *Source* chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → **Save**.
4. Khoảng 1 phút sau, trang sẽ có ở `https://<username>.github.io/happy-birthday/` 🎉

⚠️ Repo public thì ai có link cũng xem được ảnh, nên chỉ đưa lên những ảnh bạn thấy ổn.
