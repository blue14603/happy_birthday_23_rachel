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
  //  photo   : đường dẫn ảnh trong /images
  //  frame   : "gold" (khung vàng chạm trổ) hoặc "film" (dải phim)
  //  ratio   : tỉ lệ rộng/cao của ảnh (để khung ôm vừa ảnh, không cắt mất người)
  //  title   : chữ trên biển đồng dưới khung
  //  caption : tên cảnh ở mặt sau (tùy chọn)
  //  text    : lời nhắn mặt sau. Xuống dòng 2 lần (\n\n) = sang đoạn mới.
  scenes: [
    {
      photo: "images/scene-01.jpg", frame: "gold", ratio: "1600/1200",
      title: "Scene 01", caption: "Chuyến đi xa đầu tiên",
      text: "Kỉ niệm lần đầu đi chơi xa với nhau. Đội hình gồm Khuê 17, Giang 18, anh Đạt (19 hoặc 20?), anh Long 21. Giờ mình lớn hơn tất cả rùi đoá, ảo ghê k =))))\n\nMong là những bức hình này giúp Bông đi vào memory lane một chút nhé, coi như một cách tri ân cô bạn đã dũng cảm đi du học và bắt đầu 1 chương mới ngày đó và khép lại 1 hành trình rất đẹp nha.",
    },
    {
      photo: "images/scene-02.jpg", frame: "film", ratio: "722/1600",
      title: "Scene 02", caption: "Những dòng print đầu tiên",
      text: "Kỉ niệm đi học chung từ những dòng code print đầu tiên nè =))))) nền tảng đầu tiên của tất cả những model, algorithm, schema, database ba lăng nhăng mà mình học sau này =))))\n\nMay hồi đó chưa có AI nên phải viết code lên bảng kiểu truyền thống. Sau khoe con là “ngày xưa mẹ còn chả có AI mà code cho, phải code bằng tay như này con ơi”. Hẹ hẹ nhờ có những ngày đầu kiên nhẫn đi học 6-8h tối vậy mà giờ đọc code còn hiểu. Appreciate vì có bà Bông đồng hành cùng tui.",
    },
    {
      photo: "images/scene-03.jpg", frame: "film", ratio: "1600/722",
      title: "Scene 03", caption: "Đêm bão tuyết",
      text: "Kỉ niệm bão tuyết trắng trời nhưng luôn bị Andy thúc giục đi cào tuyết đi nè. Chất lượng ảnh thấp nhưng chất lượng kỉ niệm cao.\n\nĐợt này là năm thứ 2 của đại học, phải cảm ơn Bông rất nhìu vì là người bạn cùng nhà vô cùng tuyệt vời, đã giúp chăm sóc từ chuyển nhà, mua đồ, tới nấu ăn cho t mấy bữa :)) lâu lâu cũng đc sang phòng m tâm sự chị em nữa siu siu tình cảm. Không người thân bên Mẽo nhưng but you are like my big sis :3",
    },
    {
      photo: "images/scene-04.jpg", frame: "gold", ratio: "1200/1600",
      title: "Scene 04", caption: "Bữa tối ở 934",
      text: "1 trong rấttttt nhiều kỉ niệm ăn tối cùng nhau ở 934. Nhờ có những người vô cùng nhiệt thành như m và anh Đạt mà hội chúng mình có nhiều bonding activity đến vậy. Như là nấu ăn, xem phim, đón Tết, chơi board game hay pubg đến sáng, … =))))\n\nXong lại vác người về 805 lúc 3-4 giờ sáng :D giờ sinh hoạt thì đảo lộn nhưng đc cái vui :D",
    },
    {
      photo: "images/scene-05.jpg", frame: "gold", ratio: "1200/1600",
      title: "Scene 05", caption: "Vegas & những chuyến đi",
      text: "Kỉ niệm chuyến đi Vegas, cũng là 1 trong rấttttt nhiều lần đi chơi xa. Mùa holiday năm nay của t không còn là holiday nữa ùi (vì ở VN), nhưng t cứ nhớ mãi những chuyến đi Chicago và Hmart đầu tiên, rồi lần 3 đôi làm Thanksgiving potluck dinner với món ăn có tên theo chữ cái đầu, đi hiking ở Vegas, win đồ xi để đc chọn giường to cho couple ngủ ở Vegas, bữa ăn Thanksgiving với những món nhanh ở Kansas.\n\nHẹ hẹ tủi trẻ này đã siêu vui vì có người trải nghiệm cùng tuyệt vời.",
    },
    {
      photo: "images/scene-06.jpg", frame: "film", ratio: "1125/1500",
      title: "Scene 06", caption: "Chủ tịch VISA",
      text: "Hè hè không thể nhắc tới người chủ tịch đẳng cấp của VISA nè. Chủ tịch có một năm nhiều trải nghiệm với nhiều cảm xúc vui có, bực có, bối rối có, và chắc chắn là tự hào và m rất xứng đáng đc tự hào :3\n\nNhờ chủ tịch mà chúng ta có 1 năm hoạt động sôi nổi trên tít tót và những event có 1 0 2 như Ngày Hạnh Phúc, Banhmi Night, Visa By Night. Tôi quá tự hào vì người chủ tịch ngầu lòi và siêu dedicated này. Không những đã lead tổ chức những sự kiện to đùng mà còn chăm lo từng details như làm cái prop của khỉ này =)))",
    },
    {
      photo: "images/scene-07.jpg", frame: "gold", ratio: "1200/1600",
      title: "Scene 07", caption: "New York, New York",
      text: "Chị gái lớn của tôi dẫn tôi đi NY cả nhà ơiii. Hihi chắc t thích NY tới vậy cũng vì có m đã dẫn t đi chơi với sự chuẩn bị siêu chu đáo. Không mất tiền ở còn có người guide đi tàu điện siêu dễ hiểu và dành thời gian chơi ở NY với t.\n\nĐc có 2 ngày ở NY nên chỉ nhớ là hustle vch. Mọi thứ quay cuồng từ lúc lên máy bay rời khỏi MN tới lúc máy bay đáp xuống MN =)) Dù mục đích chính là đi networking nhưng cuối cùng ngủ quên nhưng vẫn là core memory của t kk =))",
    },
    {
      photo: "images/scene-08.jpg", frame: "gold", ratio: "1200/1600",
      title: "Scene 08", caption: "Quả ngọt",
      text: "Giây phút được hái quả ngọt rùi nè. Không ngờ ha là có ngày đứng ở đấy nhận cái huy chương đó dù đã dành cả 4 năm mồm nói chuyện drop out honors nhưng tay thì vẫn đăng kí lớp honors, code thesis, làm báo cáo và thuyết trình.\n\nChặng đường này cũng surreal phết. Lại là nhờ có Bông đi cùng mình mà mình mới dũng cảm làm được nhiều điều vậy á. Appreciate m nhiều :3",
    },
    {
      photo: "images/scene-09.jpg", frame: "film", ratio: "1428/2000",
      title: "Scene 09", caption: "Đôi mắt của kẻ si tình",
      text: "Đôi mắt của kẻ si tình nè. Cảm ơn Khuê đã đi cùng t từ ngày đầu tới ngày cuối (literally) và cho t vô cùng nhiều kỉ niệm đẹp nhé.\n\nThật sự không thể kể hết những lần lê lết, cắm mặt ở thư viện, những câu integral giải đi giải lại, lần thức khuya ngồi ở sofa 805 để cook ra cái website lớp thầy challou, boba tea or monster runs =))) toàn những khoảnh khắc đã 2-3-4 năm về trước rùi nhưng vẫn như một thước phim đẹp vậy. Lâu lâu lôi ra nhai lại vẫn hay =)))",
    },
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
