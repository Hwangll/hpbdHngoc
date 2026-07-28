import { siteConfig } from "./site-config";

type PostalMarkPosition = "top-left-cropped" | "top-right-cropped" | "behind-envelope-left" | "behind-envelope-right";
type PostalMarkStyle = "stamp" | "label" | "address";
type QuoteTeaserPosition = "below-envelope-left" | "below-copy-offset" | "background-upper-center" | "background-upper-left";
type QuoteTeaserStyle = "italic-small" | "ghost-large";

export type ChapterAtmosphereData = {
  id: Letter["id"];
  postalMarks: Array<{
    text: string;
    position: PostalMarkPosition;
    style: PostalMarkStyle;
    opacity: number;
    rotation: number;
  }>;
  quoteTeaser: {
    text: string;
    position: QuoteTeaserPosition;
    style: QuoteTeaserStyle;
    opacity: number;
  };
};

export type Letter = {
  id: "first" | "present" | "future" | "old";
  number: string;
  eyebrow: string;
  subtitle: string;
  birthdayLine?: string;
  headerNote?: string;
  title: string;
  introTitleLines: string[];
  introSubtitleLines: string[];
  image: string;
  caption: string;
  content: string[];
  accent?: string;
  finalQuote?: string;
  signature?: string;
  atmosphere: ChapterAtmosphereData;
};

export const letters: Letter[] = [
  {
    id: "first",
    number: "01",
    eyebrow: "Một buổi sáng rất lâu về trước",
    subtitle: "Một buổi sáng rất lâu về trước",
    title: "Gửi em yêu của ngày chúng ta mới quen",
    introTitleLines: ["Có những điều", "anh vẫn luôn", "muốn nói."],
    introSubtitleLines: ["Một buổi sáng rất lâu về trước"],
    atmosphere: {
      id: "first",
      postalMarks: [
        { text: "FIRST DELIVERY", position: "behind-envelope-right", style: "label", opacity: 0.24, rotation: -6 },
      ],
      quoteTeaser: { text: "Mọi câu chuyện đẹp đều bắt đầu rất khẽ.", position: "below-envelope-left", style: "italic-small", opacity: 0.38 },
    },
    image: "/images/first-meeting.png",
    caption: "[Ngày đầu tiên chúng ta gặp nhau]",
    content: [
      "Chào em yêu của những ngày chúng ta mới quen,",
      "Chúng ta gặp nhau trên Bumble, rồi sau đó chuyển sang nhắn tin qua Instagram. Lúc ấy, có lẽ cả hai chỉ nghĩ đơn giản là match được một người hợp nói chuyện, nhắn với nhau vài câu cho vui, chứ chẳng ai nghĩ câu chuyện này sẽ đi xa đến vậy.",
      "Anh vẫn nhớ mình đã rất ấn tượng với mái tóc đỏ của em ngày ấy. Giữa rất nhiều người, hình ảnh cô gái với mái tóc đỏ ấy đã khiến anh chú ý và tò mò muốn biết em nhiều hơn một chút.",
      "Ban đầu chỉ là những tin nhắn không quá nghiêm túc, vài câu chuyện linh tinh và những lần trêu đùa nhau. Thế nhưng chẳng biết từ lúc nào, anh bắt đầu mong chờ tin nhắn của em nhiều hơn, muốn kể cho em nghe những chuyện xảy ra trong ngày và muốn biết hôm nay em đã trải qua những gì.",
      "Có thể khi ấy anh chưa nhận ra, nhưng từ một cuộc trò chuyện bắt đầu rất tình cờ, em yêu đã dần trở thành một người đặc biệt trong cuộc sống của anh.",
      "Nếu được quay lại, anh sẽ nói với mình của ngày hôm ấy rằng: cứ tiếp tục nhắn tin đi, vì cô gái có mái tóc đỏ mà mày chỉ định nói chuyện cho vui sau này sẽ trở thành một người vô cùng quan trọng.",
      "Còn với em yêu của ngày ấy, anh chỉ muốn nói:",
    ],
    accent: "Cảm ơn em yêu vì đã quẹt phải anh, đã trả lời những tin nhắn đầu tiên và cho câu chuyện của chúng ta cơ hội được bắt đầu.",
  },
  {
    id: "present",
    number: "02",
    eyebrow: "Ngày đặc biệt của em",
    subtitle: "Ngày 30 tháng 7 — ngày một cô gái đặc biệt xuất hiện trên thế giới",
    title: "Gửi em yêu của hiện tại",
    birthdayLine: "Happy Birthday, em yêu",
    introTitleLines: ["Gửi em yêu của", "hiện tại"],
    introSubtitleLines: ["Ngày 30 tháng 7 —", "ngày một cô gái đặc biệt", "xuất hiện trên thế giới"],
    atmosphere: {
      id: "present",
      postalMarks: [
        { text: "30 JUL 2026", position: "behind-envelope-left", style: "stamp", opacity: 0.075, rotation: -5 },
      ],
      quoteTeaser: { text: "Một ngày đặc biệt nhất trong năm.", position: "below-copy-offset", style: "italic-small", opacity: 0.4 },
    },
    image: "/images/present.jpg",
    caption: "Một ngày bình thường, vì có em nên trở thành đáng nhớ.",
    accent: "Chúc mừng sinh nhật, em yêu. Anh hy vọng một ngày không xa, lời chúc này sẽ được nói trực tiếp khi anh đang đứng trước mặt em.",
    content: [
      "Chào em yêu của ngày hôm nay,",
      "Chúc mừng sinh nhật em.",
      "Cảm ơn em vì đã xuất hiện trên thế giới này, và cảm ơn em vì đã bước vào cuộc sống của anh theo một cách thật đặc biệt.",
      "Chúng ta vẫn chưa có cơ hội gặp nhau ngoài đời. Anh biết em đã phải trải qua nhiều chuyện khiến em trở nên tự ti và cần thêm thời gian để cuộc sống ổn định hơn. Anh vẫn nhớ em từng nói rằng, một ngày nào đó khi em cảm thấy sẵn sàng, chúng ta sẽ gặp nhau.",
      "Anh không muốn thúc ép em, cũng không muốn biến cuộc gặp ấy thành một áp lực. Anh chỉ mong em biết rằng anh luôn tôn trọng cảm xúc và nhịp điệu của em. Khi ngày ấy đến, anh hy vọng đó sẽ là một ngày thật nhẹ nhàng, ngày mà hai đứa cuối cùng cũng được đứng trước mặt nhau sau tất cả những tin nhắn, cuộc gọi và những điều đã cùng nhau chia sẻ.",
      "Dù chưa từng ở bên nhau theo cách thông thường, tình cảm anh dành cho em chưa bao giờ là điều hời hợt. Chúng ta đã kể cho nhau nghe rất nhiều chuyện, đã đi qua những ngày vui, những lúc mệt mỏi và cả những khoảng thời gian mà chỉ cần một lời hỏi han từ người kia cũng đủ khiến lòng mình nhẹ lại.",
      "Có những cuộc trò chuyện chẳng cần chủ đề nhưng vẫn kéo dài rất lâu. Có những ngày anh chỉ mong được nghe giọng em, biết em vẫn ổn và được ở cạnh em theo cách mà hiện tại chúng ta có thể.",
      "Anh yêu những điều nhỏ bé tạo nên em yê, cách em nói chuyện, cách em cười, những lúc em bướng bỉnh, những khi em yếu lòng và cả những lần em không nhận ra mình quan trọng với anh đến mức nào.",
      "Anh không phải lúc nào cũng hoàn hảo. Nhưng anh vẫn luôn cố gắng để hiểu em nhiều hơn, kiên nhẫn hơn và trở thành một người xứng đáng với tình cảm mà em dành cho anh.",
      "Trong tuổi mới, anh mong em sẽ dần tìm lại sự tự tin, bình yên và cảm giác an toàn trong chính cuộc sống của mình. Anh mong những điều đã từng làm em tổn thương sẽ không còn khiến em phải nghi ngờ giá trị của bản thân.",
      "Em không cần phải trở thành một phiên bản hoàn hảo để được yêu thương.",
      "Và dù ngày chúng ta gặp nhau là sớm hay muộn, anh vẫn mong mình có thể đồng hành cùng em cho đến khi em thật sự sẵn sàng.",
    ],
  },
  {
    id: "future",
    number: "03",
    eyebrow: "Một lời nhắn được gửi đến sinh nhật tiếp theo của em.",
    subtitle: `Chỉ được mở vào ngày ${siteConfig.nextBirthdayDisplay}`,
    headerNote: `Niêm phong hôm nay — mở lại ngày ${siteConfig.nextBirthdayDisplay}`,
    title: "Gửi chúng ta của một năm sau",
    introTitleLines: ["Gửi chúng ta của", "một năm sau"],
    introSubtitleLines: ["Mở ra và hãy mở lần nữa", "vào ngày 30-07-2027 để nhìn lại"],
    atmosphere: {
      id: "future",
      postalMarks: [],
      quoteTeaser: { text: "Một lá thư chỉ được mở vào năm sau.", position: "background-upper-center", style: "ghost-large", opacity: 0.075 },
    },
    image: "/images/future.png",
    caption: "Một lời nhắn được gửi đến sinh nhật tiếp theo của em.",
    content: [
      "Chào hai đứa mình của một năm sau,",
      "Không biết lúc đọc lại lá thư này, chúng ta đang ở đâu và cuộc sống của hai đứa đã thay đổi như thế nào.",
      "Anh hy vọng đến lúc ấy, chúng ta đã thật sự gặp nhau. Không còn chỉ nhìn nhau qua màn hình, không còn phải tưởng tượng cảm giác được đứng cạnh người kia, mà đã có thể cùng nhau đi ăn, đi chơi và tạo nên những kỷ niệm đầu tiên ngoài đời.",
      "Anh mong hai đứa đã có thêm thật nhiều bức ảnh cùng nhau. Có thể là ảnh trong một chuyến đi xa, một nơi em chưa từng được đến, hoặc chỉ là một tấm hình rất bình thường trong một buổi hẹn chẳng cần chuẩn bị quá nhiều. Anh muốn được đưa em đến những nơi em từng mong được nhìn thấy, cùng em khám phá những điều mới và để mỗi hành trình đều trở thành một phần trong câu chuyện của chúng ta.",
      "Có thể trong một năm ấy, hai đứa cũng đã trải qua những lúc mệt mỏi, những lần giận dỗi và cả những ngày chẳng biết phải nói với nhau thế nào. Anh không mong tình yêu của chúng ta lúc nào cũng hoàn hảo. Anh chỉ mong rằng dù có chuyện gì xảy ra, hai đứa vẫn lựa chọn ngồi lại, lắng nghe nhau và cùng nhau tìm cách bước tiếp.",
      "Anh mong chúng ta vẫn kể cho nhau nghe về một ngày đã trải qua, vẫn chia sẻ những điều nhỏ nhặt và vẫn cảm thấy may mắn vì có người kia đồng hành.",
      "Anh cũng mong hai đứa luôn ủng hộ những đam mê của nhau. Khi em có điều muốn làm, anh sẽ là người tin tưởng, động viên và đứng phía sau em. Và anh hy vọng em cũng sẽ ở bên anh như thế — không phải để thay đổi nhau, mà để cùng nhau trưởng thành và trở thành những phiên bản tốt hơn của chính mình.",
      "Tình yêu không chỉ nằm trong những khoảnh khắc lãng mạn, mà còn nằm trong việc hai người vẫn chọn ở lại, cùng nhau sửa chữa, cùng nhau cố gắng và cùng nhau đi qua những ngày bình thường nhất.",
      "Nếu lúc này hai đứa đang ở bên nhau, hãy ôm nhau một cái thay cho anh của ngày hôm nay.",
      "Và nếu chúng ta đang chuẩn bị cho một chuyến đi mới, anh hy vọng em yêu vẫn háo hức như lần đầu tiên hai đứa được gặp nhau.",
    ],
  },
  {
    id: "old",
    number: "04",
    eyebrow: "Khi thời gian đã dịu lại",
    subtitle: "Khi thời gian đã dịu lại",
    title: "Gửi chúng ta khi đã già",
    introTitleLines: ["Gửi chúng ta", "khi đã già"],
    introSubtitleLines: ["Khi thời gian", "đã dịu lại"],
    atmosphere: {
      id: "old",
      postalMarks: [],
      quoteTeaser: { text: "Khi thời gian đã dịu lại.", position: "background-upper-left", style: "ghost-large", opacity: 0.11 },
    },
    image: "/images/old-us.png",
    caption: "Hẹn gặp em ở tất cả những ngày sau này.",
    content: [
      "Chào hai đứa mình của rất nhiều năm sau,",
      "Không biết lúc này tóc của chúng ta đã bạc chưa, đôi chân có còn đủ khỏe để cùng nhau đi thật xa, và em yêu có còn nhớ trang web anh đã làm tặng em vào ngày sinh nhật năm ấy hay không.",
      "Có lẽ khi đó, rất nhiều thứ đã thay đổi. Những tin nhắn đầu tiên trên Instagram, những cuộc trò chuyện kéo dài qua màn hình và cả khoảng thời gian chúng ta mong chờ ngày được gặp nhau giờ đây đã trở thành những ký ức rất xa.",
      "Anh hy vọng hai đứa mình vẫn nhớ khoảnh khắc lần đầu tiên được đứng trước mặt nhau. Vẫn nhớ những chuyến đi đầu tiên, những nơi chúng ta từng cùng nhau đặt chân đến, những bức ảnh đã chụp và cả những bữa ăn tưởng chừng rất bình thường nhưng khi nhìn lại lại trở nên vô cùng quý giá.",
      "Chắc chắn hành trình ấy sẽ không chỉ có những ngày vui. Có thể chúng ta đã từng giận nhau, từng mệt mỏi và từng có những lúc chẳng biết phải nói gì. Nhưng anh mong rằng sau tất cả, hai đứa vẫn lựa chọn ngồi lại, lắng nghe, cùng nhau sửa chữa và tiếp tục đồng hành.",
      "Và anh mong dù đã ở bên nhau thật nhiều năm, hai đứa mình vẫn sến súa như những ngày đầu mới yêu. Anh vẫn thích trêu em như một đứa trẻ, còn em vẫn giả vờ giận rồi lại bật cười vì những trò ngốc nghếch của anh. Mong rằng thời gian chỉ làm tóc chúng ta bạc đi, chứ không lấy mất sự đáng yêu, tinh nghịch và những rung động mà hai đứa từng dành cho nhau.",
      "Anh còn tưởng tượng đến một ngày Bi (Nguyễn Xuân Hoàng Phúc) và Bơ (Nguyễn Hồng Ngọc Hân) đều đã trưởng thành, có gia đình và những đứa con của riêng mình. Vào những ngày đặc biệt, tất cả lại trở về, con cháu quây quần quanh hai đứa mình, căn nhà đầy tiếng nói cười và những câu chuyện cũ được kể đi kể lại. Khi ấy, anh mong chúng ta sẽ ngồi cạnh nhau, nhìn gia đình mà hai đứa đã cùng vun đắp và cảm thấy rằng mọi chờ đợi, cố gắng và yêu thương trong những năm tháng tuổi trẻ đều thật sự xứng đáng.",
      "Đến lúc ấy, có thể chúng ta không còn nhớ rõ từng câu đã nói hay từng nơi đã đi qua. Nhưng anh hy vọng cảm giác bình yên khi ngồi cạnh em yêu vẫn còn nguyên như những ngày đầu.",
      "Nếu được quay lại từ đầu, anh vẫn sẽ quẹt phải em trên Bumble, vẫn sẽ chuyển sang nhắn tin với em qua Instagram và vẫn sẽ tò mò về cô gái có mái tóc đỏ ngày ấy.",
      "Anh vẫn muốn đi qua tất cả những ngày chờ đợi, những lần vui buồn và từng chặng đường phía trước, miễn là cuối cùng người ngồi cạnh anh vẫn là em.",
    ],
    finalQuote: "Nếu có thêm một cuộc đời khác, anh vẫn mong mình có thể nhận ra em giữa rất nhiều người.",
    signature: "Xuân Hoàng",
  },
];

export const promises = [
  "Đưa em đến ít nhất một nơi em chưa từng được đặt chân tới.",
  "Cất thêm thật nhiều bức ảnh và những kỷ niệm bình thường.",
  "Luôn lắng nghe nhau, kể cả trong những ngày khó nói nhất.",
  "Ủng hộ đam mê của nhau và đồng hành trên con đường mỗi người lựa chọn.",
  "Vẫn chọn nhau, không chỉ trong những ngày vui mà cả những ngày khó khăn.",
];
