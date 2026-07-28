export type Letter = {
  id: "first" | "present" | "future" | "old";
  number: string;
  eyebrow: string;
  title: string;
  image: string;
  caption: string;
  content: string[];
  accent?: string;
};

export const sweetheartName = "Ngọc";
export const nextBirthday = "28.07.2027";

export const letters: Letter[] = [
  {
    id: "first",
    number: "01",
    eyebrow: "Một buổi sáng rất lâu về trước",
    title: "Gửi em của ngày chúng ta mới quen",
    image: "/images/first-meeting.jpg",
    caption: "[Ngày đầu tiên chúng ta gặp nhau]",
    content: [
      "Chào em của những ngày chúng ta mới quen,",
      "Lúc đó, có lẽ cả hai chúng ta đều chưa biết câu chuyện này sẽ đi được bao xa. Anh cũng không nghĩ một người ban đầu còn xa lạ, sau này lại trở thành người anh muốn kể mọi chuyện trong ngày.",
      "Anh vẫn nhớ cảm giác chờ đợi một tin nhắn, những lần cả hai còn ngại ngùng và chưa hiểu rõ về nhau. Có thể khi đó anh chưa nhận ra, nhưng em đã dần trở thành một phần đặc biệt trong cuộc sống của anh.",
      "Nếu được quay lại, anh sẽ nói với mình của ngày ấy: hãy trân trọng cô gái này thật nhiều. Và với em, anh chỉ muốn nói: cảm ơn em vì đã cho anh cơ hội được bước vào cuộc sống của em.",
    ],
  },
  {
    id: "present",
    number: "02",
    eyebrow: "28 tháng 7 · hôm nay",
    title: "Gửi em của hiện tại",
    image: "/images/present.jpg",
    caption: "Một ngày bình thường, vì có em nên trở thành đáng nhớ.",
    accent: "Chúc mừng sinh nhật, cô gái anh yêu.",
    content: [
      "Chào em của ngày hôm nay, chúc mừng sinh nhật em.",
      "Cảm ơn em vì đã xuất hiện trên thế giới này và cũng cảm ơn em vì đã xuất hiện trong cuộc sống của anh. Từ khi có em, rất nhiều điều bình thường đã trở nên đáng nhớ hơn.",
      "Một buổi đi ăn bình thường cũng vui hơn. Một cuộc trò chuyện không có chủ đề cũng có thể kéo dài rất lâu. Một ngày mệt mỏi cũng nhẹ nhàng hơn chỉ vì có em ở bên.",
      "Anh yêu những điều nhỏ nhặt tạo nên con người em — cách em cười, những lúc em bướng bỉnh, và cả những khi em không nhận ra mình quan trọng với anh đến mức nào.",
      "Anh không phải lúc nào cũng hoàn hảo. Nhưng anh vẫn luôn cố gắng, để trở thành một người xứng đáng với tình cảm em dành cho anh. Trong tuổi mới, anh mong em luôn khỏe mạnh, vui vẻ và tự tin với chính mình.",
    ],
  },
  {
    id: "future",
    number: "03",
    eyebrow: "Niêm phong cho một ngày mai",
    title: "Gửi chúng ta của một năm sau",
    image: "/images/future.jpg",
    caption: "Một lời hẹn, để mở lại khi mùa hè trở về.",
    content: [
      "Chào hai đứa mình của một năm sau, không biết lúc đọc lại lá thư này, chúng ta đang ở đâu.",
      "Có thể hai đứa đã có thêm nhiều bức ảnh, nhiều câu chuyện và cả những lần giận dỗi mà hiện tại chưa thể biết trước. Anh không mong tình yêu của chúng ta luôn hoàn hảo.",
      "Anh chỉ mong rằng dù có chuyện gì xảy ra, hai đứa vẫn lựa chọn ngồi xuống và lắng nghe nhau; vẫn kể cho nhau nghe về một ngày đã trải qua và vẫn cảm thấy may mắn vì có người kia ở bên.",
      "Tình yêu không chỉ nằm trong những khoảnh khắc lãng mạn, mà còn nằm trong việc hai người vẫn chọn ở lại, cùng nhau sửa chữa và cùng nhau trưởng thành.",
    ],
  },
  {
    id: "old",
    number: "04",
    eyebrow: "Khi thời gian đã dịu lại",
    title: "Gửi chúng ta khi đã già",
    image: "/images/old-us.jpg",
    caption: "Hẹn gặp em ở tất cả những ngày sau này.",
    content: [
      "Chào hai đứa mình của rất nhiều năm sau, không biết lúc này tóc của chúng ta đã bạc chưa.",
      "Có lẽ khi đó nhiều thứ đã thay đổi. Những bức ảnh ngày hôm nay đã trở thành những kỷ niệm rất xa. Nhưng anh hy vọng, sau tất cả những năm tháng ấy, chúng ta vẫn ngồi cạnh nhau.",
      "Vẫn nhớ lần đầu gặp nhau, những ngày đầu nhắn tin, những chuyến đi, những lần cãi nhau rồi lại làm hòa. Và khi nhìn lại, hai đứa có thể mỉm cười: chúng ta đã có một hành trình thật đẹp.",
      "Nếu được quay lại từ đầu, anh vẫn muốn gặp em. Và nếu có thêm một cuộc đời khác, anh vẫn hy vọng mình có thể nhận ra em giữa rất nhiều người.",
    ],
  },
];

export const promises = [
  "Lắng nghe nhau, cả trong những ngày khó nói nhất.",
  "Cất thêm thật nhiều bức ảnh và những bữa ăn bình thường.",
  "Cùng nhau đi đến một nơi mà hai đứa vẫn muốn đến.",
  "Không quên nắm tay nhau khi mọi thứ trở nên bận rộn.",
];
