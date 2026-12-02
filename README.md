# 🎁 Trang web quà sinh nhật

Web tĩnh dạng "lịch mở quà": bấm vào từng hộp để mở ra một tấm ảnh kỷ niệm kèm một lời chúc. Mở hết các hộp thì món quà cuối (một lá thư) sẽ được mở khóa.

## 1. Tùy chỉnh nội dung

Chỉ cần sửa **`config.js`**:

- `friendName`, `fromName`: tên người nhận / người tặng
- `intro`: lời mở đầu
- `birthday`: ngày sinh nhật (dùng để đếm ngược)
- `lockUntilBirthday`: `true` để khóa quà cho tới đúng ngày
- `music`: đường dẫn file nhạc nền (tùy chọn), ví dụ `music/song.mp3`
- `gifts`: danh sách hộp quà (ảnh, tiêu đề, ngày, lời chúc, emoji). Thêm hoặc bớt tùy ý.
- `finalGift`: lá thư cuối cùng

Ảnh bỏ vào thư mục `images/` (ví dụ `images/1.jpg`). Nếu thiếu ảnh, trang sẽ tự hiện emoji thay thế.

> Mẹo: nên nén ảnh trước khi đưa lên (chiều rộng khoảng 1200px, dung lượng dưới 500KB) để trang tải nhanh trên điện thoại.
> Lưu ý: tên file phân biệt chữ hoa, chữ thường trên GitHub Pages (`1.JPG` khác `1.jpg`).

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
