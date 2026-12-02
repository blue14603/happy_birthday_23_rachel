// ============================================================
//  👉 FILE DUY NHẤT BẠN CẦN SỬA 👈
//  Đổi tên, lời chúc, đường dẫn ảnh ở đây là xong.
//  Ảnh bỏ vào thư mục /images (jpg, png, webp... đều được).
// ============================================================

const CONFIG = {
  // Tên người được chúc mừng
  friendName: "Rachel",

  // Tên của bạn (người tặng)
  fromName: "Tớ",

  // ---------------- INTRO (đèn bàn nhảy lên chữ I) ----------------
  introAnimation: {
    enabled: true,                                 // false = bỏ intro, vào thẳng lịch quà
    word: "PIXAR",                                 // chữ trên sân khấu (nên có chữ "I")
    bannerText: "Happy 23rd Birthday Rachelll",    // chữ trên banner
  },

  // Lời nhắn hiện ở đầu trang lịch quà
  intro: "Hôm nay là một ngày đặc biệt, nên tớ chuẩn bị cho cậu vài món quà nhỏ. Mỗi hộp là một kỷ niệm và một lời chúc. Mở từ từ thôi nhé! 🎁",

  // Ngày sinh nhật (YYYY-MM-DD). Dùng cho dòng chữ đếm ngược.
  birthday: "2026-12-20",

  // true = khóa toàn bộ quà cho tới đúng ngày sinh nhật (để bạn gửi link trước cũng được)
  lockUntilBirthday: false,

  // Nhạc nền (tùy chọn). Bỏ file mp3 vào /music rồi ghi đường dẫn, ví dụ "music/happy-birthday.mp3".
  // Để "" nếu không dùng nhạc.
  music: "",

  // ---------------- CÁC HỘP QUÀ ----------------
  // Thêm/bớt thoải mái, bao nhiêu hộp cũng được.
  //   photo : đường dẫn ảnh (để "" nếu không có ảnh)
  //   title : tiêu đề kỷ niệm
  //   date  : thời gian/địa điểm (tùy chọn)
  //   wish  : lời chúc / lời nhắn
  //   emoji : hiện khi chưa có ảnh
  gifts: [
    {
      photo: "images/1.jpg",
      title: "Lần đầu gặp nhau",
      date: "Tháng 9, 2019",
      wish: "Ai mà ngờ được cái đứa ngồi cạnh tớ hôm đó lại thành bạn thân lâu đến vậy. Chúc cậu tuổi mới luôn gặp được những người tốt như cậu đã gặp tớ =))",
      emoji: "👋",
    },
    {
      photo: "images/2.jpg",
      title: "Chuyến đi đầu tiên",
      date: "Đà Lạt, 2021",
      wish: "Lạnh run mà vẫn đòi ăn kem. Chúc cậu tuổi mới đi thật nhiều nơi, và nhớ rủ tớ theo nhé!",
      emoji: "🧳",
    },
    {
      photo: "images/3.jpg",
      title: "Những buổi ôn thi xuyên đêm",
      date: "",
      wish: "Cảm ơn cậu vì đã cùng tớ vượt qua những lúc mệt nhất. Chúc cậu luôn đủ sức khỏe và kiên nhẫn để đạt được mọi thứ cậu muốn.",
      emoji: "📚",
    },
    {
      photo: "images/4.jpg",
      title: "Quán quen",
      date: "",
      wish: "Chúc cậu năm nay ăn mãi không béo, tiêu mãi không hết tiền 💸",
      emoji: "🍜",
    },
    {
      photo: "images/5.jpg",
      title: "Lần cãi nhau to nhất",
      date: "",
      wish: "Giận nhau được đúng 2 tiếng rồi lại nhắn tin. Chúc tình bạn mình cứ mãi như vậy nhé.",
      emoji: "😤",
    },
    {
      photo: "images/6.jpg",
      title: "Ảnh dìm huyền thoại",
      date: "",
      wish: "Tấm này tớ giữ làm bảo hiểm. Chúc cậu tuổi mới xinh đẹp hơn (để tớ hết cái để dìm) 🤭",
      emoji: "📸",
    },
    {
      photo: "images/7.jpg",
      title: "Sinh nhật năm ngoái",
      date: "",
      wish: "Năm ngoái cậu ước gì nhỉ? Mong là nó đã thành sự thật. Còn năm nay, chúc cậu ước gì được nấy!",
      emoji: "🎂",
    },
    {
      photo: "images/8.jpg",
      title: "Điều tớ chưa từng nói",
      date: "",
      wish: "Có cậu làm bạn là một trong những điều may mắn nhất của tớ. Chúc cậu luôn hạnh phúc, thật sự hạnh phúc.",
      emoji: "💌",
    },
  ],

  // ---------------- MÓN QUÀ CUỐI ----------------
  // Mở khóa sau khi đã mở hết các hộp ở trên.
  finalGift: {
    photo: "images/final.jpg",
    title: "Chúc mừng sinh nhật! 🎉",
    message:
      "Gửi cậu,\n\nCảm ơn cậu vì đã luôn ở đây, qua những ngày vui lẫn ngày tệ. Tuổi mới chúc cậu thật nhiều sức khỏe, thật nhiều niềm vui, công việc thuận lợi, và luôn được yêu thương.\n\nDù sau này có bận rộn thế nào thì nhớ là vẫn còn tớ nhé.\n\nSinh nhật vui vẻ! 🥳",
  },
};
