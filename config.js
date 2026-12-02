// ============================================================
//  👉 FILE DUY NHẤT BẠN CẦN SỬA 👈
//  Ảnh bỏ vào thư mục /images, đặt tên đúng như bên dưới
//  (scene-01.jpg, scene-02.jpg, ...). Đuôi .jpg/.png/.webp đều được,
//  chỉ cần sửa lại đường dẫn cho khớp.
// ============================================================

const CONFIG = {
  friendName: "Khuê",   // tên hiện trong trang
  fromName: "Nấm Bò",       // tên bạn (ký cuối thư)

  // ---------------- INTRO (đèn bàn nhảy lên chữ I) ----------------
  introAnimation: {
    enabled: true,
    word: "PIXAR",
    bannerText: "Happy 23rd Birthday Rachelll",
  },

  // Ngày sinh nhật (YYYY-MM-DD).
  birthday: "2026-12-02",
  // true = khóa cửa phòng chiếu tới đúng ngày (để gửi link trước cũng được)
  lockUntilBirthday: false,

  // ---------------- PHÒNG CHIẾU ----------------
  room: {
    nowShowing: "NẤM BÒ PRESENTS",
    title: "The Eve Before 23",           // tên phim, chữ to trên bảng đèn
    subtitle: "starring Bông Bò · 02.12",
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
    letter: "Gửi Khuê,\n\nChúc mừng sinh nhật tuổi 23 nha. Siêu lớn rùiiiii\n\nĐầu tiên là chúc mừng vì có thể khép lại 1 năm 2026 với nhiều achievement đạt được nhé. T là m thì t đã khoe trên mạng khắp nơi về những thành tựu của mình rùi, và dù m không khoe thì t cũng biết m chắc phải thấy siêu tự hào và vui. Hãy cho mình được cảm nhận niềm vui đó thật trọn vẹn nhé, vì năm vừa rồi m đi qua, từ học hành master, navigate những thay đổi về chính sách immigration, duy trì các mối quan hệ tình yêu, bạn bè, gia đình, phỏng vấn và xin được việc, và giờ là adapt với công việc mới thì không có task nào là đơn giản cả. T rất nể m luôn :3 T rất ngưỡng mộ determination để ở lại Mỹ để tiếp tục chặng đường master và ở với anh Đạt của m, thực sự rất inspiring với t luôn đó :3 Chắc hẳn m cũng đã phải tin vào bản thân rất nhiều và bước qua nhiều lần thấy insecure khi đi con đường này. Thực sự quá mạnh mẽ luôn rùi.\n\nDù cả năm qua cuộc đời cũng rẽ hướng và mình cũng đồng hành cùng nhau ít ít đi rùi, nhưng t vẫn mong là mình vẫn cứ thế đi tiếp chặng đường này một cách low key z nha. Vẫn rất appreciate m vì vẫn sẵn sàng nghe t tâm sự chuyện buồn hay khó nói, hay để t chia sẻ những chuyện vui, hoặc thậm chí những chuyện rất đời thường của t =))) dù chúng ta cách nhau ngót nghét 15k km và 13 tiếng. Nếu m có khó khăn gì thì t cũng sẵn sàng nghe và giúp đỡ nữa, nên đừng vì khoảng cách mà thấy mình xa cách nhau nha. T vẫn luôn thấy vui khi được catch up cùng m và chị Quỳnh Anh hehe\n\nNăm tiếp theo này t đoán cũng là một năm exciting nhưng stressful với m. Vì thay đổi môi trường không còn là đi học nữa, rồi phải adapt với chuyện đi làm, không biết môi trường công sở bên Mỹ sao chứ thấy VN hơi phức tạp :’)) Hmmm không biết m có bao giờ thấy vậy không nhưng đi làm kiểu hơi cô đơn í. Kiểu người ngoài thấy là mình đạt được tất cả rồi, mình chắc hẳn là thấy vui lắm, cuộc sống 10/10, không có gì để buồn, nhưng đâu đó t tin là mình vẫn nhiều chuyện để OVTK và tự mình thấy cuộc sống của mình cũng đang chả make sense và chả đi về đâu cả. Nếu m có thấy buồn và cô đơn vì điều đó thì cũng thả lỏng 1 chút và biết nó bình thường và là a part of growing up thui. Nếu được thì cứ mở lòng, chắc ai cũng đồng cảm đc á. Đương nhiên t vẫn mong m có một chặng đường ez và bình yên nhất có thể, và t cũng sẵn sàng nghe nếu m cần tâm sự. Nếu có thể mong chúng ta vẫn hỗ trợ, bảo ban nhau học hành, nhìn về career lâu dài như hồi còn đi học nữa =))))  Hẹ hẹ người ta bảo người trẻ sướng nhất là vì có nhiều thời gian và năng lượng là có thật đấy. Một lời khuyên nghe hơi các cụ tí, và có lẽ tự m cũng thấy điều này rồi, nhưng khi còn trẻ thì giữ vững tinh thần ham học hỏi, quyết chiến, quyết thắng nhé. Thậm chí work life balance còn không quan trọng bằng việc được theo đuổi khao khát của mình =))\n\nMong năm tới của m có thật nhiều niềm vui, đi du lịch được thêm nhiều nơi mới, có thêm nhiều kỉ niệm đẹp với anh Đạt nha (chờ ngày 2 người về chung nhà), và có dịp thì về VN chơi với t nha. Giờ bước đầu cũng secure được cuộc sống ở Mẽo rùi, tận hưởng nó thật nhiều nhéeee. Chúc m cũng đạt được những kì vọng của m ở chỗ làm mới. And again, nhớ giữ sức khoẻ nha, có thời gian hơn rùi thì prioritise giấc ngủ, ăn uống, và vận động cơ thể.  Sau 1 năm đi làm đúng là thấy 80% những vấn đề trong cuộc đời từ chán nản, gù lưng, rụng tóc, mỡ máu cao đều do đi làm cả =))))) Huhu tại sao t đi làm 1 năm mà thấy thấm thía như các cụ rồi =))\n\nHappy birthday c Bông iu của t nhé. Cụng ly trong tưởng tượng để chúc m có một hành trình tiếp theo siêu đáng nhớ nha. Chúc m ngày hôm nay sẽ nhận được nhiều lời chúc từ gia đình, bạn bè, đồng nghiệp và thấy mình là người đặc biệt nhất thế giới nhéee. You deserve itttt.\n\nTự nhiên nhớ lại năm nhất sinh nhật m cũng lóc cóc theo m về dorm chiều ngày 2/12 vào lúc 3h chiều và nghe m kể là m đẻ ra vào tầm 3-4g sáng ngày 3/12 ở VN. Nên t cũng đang cố cook quả website xong sát sát giờ đó cho ló đặc biệt xí =)))))))",
    signature: "Nấm Bò",
    credits: [
      { role: "Starring", name: "Bông Bò" },
      { role: "Directed by", name: "Nấm Bò" },
      { role: "Soundtrack", name: "December Mixtape" },
    ],
    closing: "Happy 23rd Birthday, Khuê 🎂",
  },
};
