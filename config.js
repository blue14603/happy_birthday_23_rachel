// ============================================================
//  👉 FILE DUY NHẤT BẠN CẦN SỬA 👈
//  Ảnh bỏ vào thư mục /images, đặt tên đúng như bên dưới
//  (scene-01.jpg, scene-02.jpg, ...). Đuôi .jpg/.png/.webp đều được,
//  chỉ cần sửa lại đường dẫn cho khớp.
// ============================================================

const CONFIG = {
  friendName: "Khuê",   // tên hiện trong trang
  fromName: "Tớ",       // tên bạn (ký cuối thư)

  // ---------------- INTRO (đèn bàn nhảy lên chữ I) ----------------
  introAnimation: {
    enabled: true,
    word: "PIXAR",
    bannerText: "Happy 23rd Birthday Rachelll",
  },

  // Ngày sinh nhật (YYYY-MM-DD).
  birthday: "2026-12-20",
  // true = khóa cửa phòng chiếu tới đúng ngày (để gửi link trước cũng được)
  lockUntilBirthday: false,

  // ---------------- PHÒNG CHIẾU ----------------
  room: {
    nowShowing: "NOW SHOWING",
    title: "Khuê",                     // chữ to trên bảng đèn
    subtitle: "Happy 23rd Birthday",
    hint: "Chạm vào từng khung hình để lật xem nhé",
  },

  // ---------------- CÁC KHUNG HÌNH ----------------
  //  frame : "gold" (khung vàng chạm trổ) hoặc "film" (dải phim)
  //  shape : "portrait" (dọc 4:5), "landscape" (ngang 4:3), "square" (vuông)
  //  → Mình đã chọn sẵn khung + tỉ lệ cho đẹp tường. Bạn chỉ cần chọn ảnh
  //    có hướng hợp với "shape" (ảnh lệch tỉ lệ vẫn được, sẽ tự cắt vừa khung).
  //  title : tên cảnh nhỏ ở mặt sau (tùy chọn)
  //  text  : 2–3 câu bạn trân trọng ở Khuê (hiện khi lật ảnh)
  scenes: [
    { photo: "images/scene-01.jpg", frame: "gold", shape: "portrait",
      title: "Scene 01", text: "Viết 2–3 câu về điều bạn trân trọng ở Khuê vào đây. Ví dụ: cách cậu luôn lắng nghe mà chẳng bao giờ phán xét." },
    { photo: "images/scene-02.jpg", frame: "film", shape: "landscape",
      title: "Scene 02", text: "Nội dung mặt sau tấm thứ hai." },
    { photo: "images/scene-03.jpg", frame: "gold", shape: "square",
      title: "Scene 03", text: "Nội dung mặt sau tấm thứ ba." },
    { photo: "images/scene-04.jpg", frame: "film", shape: "portrait",
      title: "Scene 04", text: "Nội dung mặt sau tấm thứ tư." },
    { photo: "images/scene-05.jpg", frame: "gold", shape: "landscape",
      title: "Scene 05", text: "Nội dung mặt sau tấm thứ năm." },
    { photo: "images/scene-06.jpg", frame: "gold", shape: "portrait",
      title: "Scene 06", text: "Nội dung mặt sau tấm thứ sáu." },
    { photo: "images/scene-07.jpg", frame: "film", shape: "square",
      title: "Scene 07", text: "Nội dung mặt sau tấm thứ bảy." },
    { photo: "images/scene-08.jpg", frame: "gold", shape: "portrait",
      title: "Scene 08", text: "Nội dung mặt sau tấm thứ tám." },
    { photo: "images/scene-09.jpg", frame: "film", shape: "landscape",
      title: "Scene 09", text: "Nội dung mặt sau tấm thứ chín." },
    { photo: "images/scene-10.jpg", frame: "gold", shape: "landscape",
      title: "Scene 10", text: "Nội dung mặt sau tấm thứ mười." },
  ],

  // ---------------- MÁY HÁT (Spotify) ----------------
  // Đổi bài: trên Spotify bấm "Chia sẻ → Sao chép liên kết bài hát" rồi dán vào "spotify".
  // Lưu ý: Khuê cần đăng nhập Spotify trên trình duyệt thì mới nghe trọn bài,
  // nếu không Spotify chỉ cho nghe 30 giây.
  songs: [
    { title: "Heather", artist: "Conan Gray", color: "#7c8cb5",
      spotify: "https://open.spotify.com/track/00SMNEypR5LskVDgFv01tN" },
    { title: "Back To December (Taylor's Version)", artist: "Taylor Swift", color: "#8e5a9b",
      spotify: "https://open.spotify.com/track/79uDOz0zuuWS7HWxzMmTa2" },
    { title: "Đêm Giáng Sinh Mùa Hạ", artist: "Bùi Trường Linh & Anh Trai Say Hi", color: "#2f6b4f",
      spotify: "https://open.spotify.com/track/2hS6LfQmkTvbax0FN9a7rs" },
    { title: "Santa Tell Me", artist: "Ariana Grande", color: "#b8323f",
      spotify: "https://open.spotify.com/track/0lizgQ7Qw35od7CYaoMBZb" },
    { title: "Mistletoe", artist: "Justin Bieber", color: "#3d7a3a",
      spotify: "https://open.spotify.com/track/7xapw9Oy21WpfEcib2ErSA" },
    { title: "Christmas Tree Farm", artist: "Taylor Swift", color: "#c0703a",
      spotify: "https://open.spotify.com/track/2mvabkN1i2gLnGAPUVdwek" },
  ],

  // ---------------- THE END (lá thư dài, chạy như credits phim) ----------------
  // Xem hết tất cả khung hình thì nút "The End" mới mở.
  // Xuống dòng 2 lần (\n\n) = sang đoạn mới.
  finale: {
    letter:
      "Gửi Khuê,\n\n" +
      "Đây là chỗ để bạn viết lá thư dài và sến nhất có thể. Cứ viết thoải mái, chữ sẽ tự chạy chậm như credits cuối phim.\n\n" +
      "Đoạn thứ hai...\n\n" +
      "Đoạn thứ ba...\n\n" +
      "Chúc mừng sinh nhật 23 tuổi. Thương cậu nhiều.",
    signature: "Tớ",
    // Vài dòng credits vui ở cuối (để [] nếu không muốn)
    credits: [
      { role: "Starring", name: "Khuê as Herself" },
      { role: "Directed by", name: "Tớ" },
      { role: "Soundtrack", name: "December Mixtape" },
      { role: "Filmed on location", name: "23 năm cuộc đời của cậu" },
    ],
    closing: "Happy 23rd Birthday, Khuê 🎂",
  },
};
