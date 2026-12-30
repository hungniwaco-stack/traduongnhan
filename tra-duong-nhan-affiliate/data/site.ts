export type FAQ = { question: string; answer: string };
export type Need = "dep-da" | "ngu-ngon" | "van-phong";
export const needs: { id: Need; label: string }[] = [
  { id: "dep-da", label: "Đẹp da" },
  { id: "ngu-ngon", label: "Ngủ ngon" },
  { id: "van-phong", label: "Dân văn phòng" }
];
export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: "tra-duong-nhan" | "review-tra-duong-nhan" | "routine-dep-da" | "thanh-loc-co-the" | "kien-thuc-duong-nhan";
  productId?: string | null; // null: bài không gợi ý sản phẩm nào
  relatedSlugs?: string[];
  intro: string;
  toc: string[];
  quickSummary?: string[];
  bestFor?: string[];
  notFor?: string[];
  sections: { heading: string; subheading: string; body?: string[]; points: string[] }[];
  faqs: FAQ[];
  needs: Need[];
  updatedAt: string;
};

export type Product = {
  id: string;
  name: string;
  image: string;
  priceOriginal: number;
  priceSale: number;
  shortDesc: string;
  benefits: string[];
  ingredients: string;
  whoFor: string;
  howToBrew: string;
  experience: string;
  caution: string;
  affiliateUrl: string;
  brand?: string;
  shortName?: string; // tên gọn cho H1/title; name giữ đúng tên trên sàn
  needs: Need[];
  updatedAt: string;
};

export const categories = [
  { slug: "tra-duong-nhan", name: "Trà dưỡng nhan", desc: "Gợi ý trà dưỡng nhan dễ bắt đầu, dễ duy trì mỗi ngày." },
  { slug: "review-tra-duong-nhan", name: "Review trà dưỡng nhan", desc: "Gợi ý chọn trà dưỡng nhan theo nhu cầu, khẩu vị và lịch sinh hoạt." },
  { slug: "routine-dep-da", name: "Routine đẹp da", desc: "Routine uống trà và chăm sóc da đơn giản cho người bận rộn." },
  { slug: "thanh-loc-co-the", name: "Thanh lọc cơ thể", desc: "Thay đồ uống ngọt bằng trà thảo mộc và giữ thói quen lành mạnh." },
  { slug: "kien-thuc-duong-nhan", name: "Kiến thức dưỡng nhan", desc: "Kiến thức nền về thành phần, cách uống và lưu ý khi dùng trà dưỡng nhan." }
] as const;

export const categoryLabelMap: Record<BlogPost["category"], string> = {
  "tra-duong-nhan": "Trà dưỡng nhan",
  "review-tra-duong-nhan": "Review trà dưỡng nhan",
  "routine-dep-da": "Routine đẹp da",
  "thanh-loc-co-the": "Thanh lọc cơ thể",
  "kien-thuc-duong-nhan": "Kiến thức dưỡng nhan"
};

export const products: Product[] = [
  {
    id: "che-duong-nhan-14-vi-500g-hoa-moc",
    shortName: "Chè dưỡng nhan 14 vị 500g có hoa mộc, Thiên Nhân",
    name: "Chè Dưỡng Nhan 14 Vị 500gr Có Hoa Mộc [Mua Gói Lớn 500gr]",
    image: "/images/products/01.jpg",
    priceOriginal: 105000,
    priceSale: 83000,
    shortDesc: "Giá bán: 83.000đ. Hộp nguyên liệu chè dưỡng nhan 14 vị Thiên Nhân 8272, gói lớn 500g, có hoa mộc.",
    benefits: ["14 vị, có hoa mộc", "Gói lớn 500g", "Tự chỉnh độ ngọt khi nấu"],
    ingredients: "Set nguyên liệu khô 14 vị, khối lượng 500g, có hoa mộc. Trong ảnh món chè thành phẩm của người bán có thể thấy táo đỏ, kỷ tử, hạt sen và sợi đông trùng hạ thảo. Danh sách đủ 14 vị: xem trên bao bì.",
    whoFor: "Người thích tự nấu chè tại nhà và muốn một gói 500g để chia ra nấu nhiều lần.",
    howToBrew: "Cách nấu phổ biến cho set chè dưỡng nhan: ngâm riêng tuyết yến hoặc nhựa đào (nếu có) theo thời gian ghi trên gói rồi nhặt sạch tạp chất; rửa các nguyên liệu khô; ninh hạt sen, táo đỏ trước khoảng 20–30 phút trên lửa nhỏ, sau đó thêm phần còn lại và nêm đường phèn sau cùng. Nếu bao bì có hướng dẫn khác, hãy làm theo bao bì.",
    experience: "Đây là set để nấu thành chè, không phải trà túi pha nhanh. Có thể ăn ấm hoặc để ngăn mát rồi dùng lạnh.",
    caution: "Người dị ứng nấm, đang mang thai, cho con bú hoặc đang điều trị bệnh nên hỏi bác sĩ trước. Người cần kiểm soát đường huyết nên giảm đường phèn.",
    affiliateUrl: "https://s.shopee.vn/gNJfaVqBY",
    brand: "Thiên Nhân 8272",
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  },
  {
    id: "che-duong-nhan-tuyet-yen-onici",
    shortName: "Set chè dưỡng nhan tuyết yến ONICI 13 nguyên liệu",
    name: "Chè dưỡng nhan tuyết yến ONICI SET 20-30 Gói Trà Thảo Mộc Dưỡng Nhan",
    image: "/images/products/02.jpg",
    priceOriginal: 78000,
    priceSale: 78000,
    shortDesc: "Giá bán: 78.000đ. Set nguyên liệu chè dưỡng nhan tuyết yến ONICI; theo ảnh người bán gồm 13 nguyên liệu, nấu được 12–15 chén.",
    benefits: ["13 nguyên liệu (theo ảnh người bán)", "Nấu được khoảng 12–15 chén", "Nguyên liệu đóng sẵn theo set"],
    ingredients: "13 nguyên liệu, trong đó có tuyết yến. Ảnh set của người bán cho thấy táo đỏ, kỷ tử, hạt sen, đông trùng hạ thảo, hạt chia và đường phèn. Danh sách đầy đủ: xem trên bao bì.",
    whoFor: "Người muốn nấu thử một mẻ vừa phải với set đã phối sẵn, không phải tự mua từng loại.",
    howToBrew: "Cách nấu phổ biến cho set chè dưỡng nhan: ngâm riêng tuyết yến hoặc nhựa đào (nếu có) theo thời gian ghi trên gói rồi nhặt sạch tạp chất; rửa các nguyên liệu khô; ninh hạt sen, táo đỏ trước khoảng 20–30 phút trên lửa nhỏ, sau đó thêm phần còn lại và nêm đường phèn sau cùng. Nếu bao bì có hướng dẫn khác, hãy làm theo bao bì.",
    experience: "Một set nấu được nhiều chén, có thể chia ra hũ nhỏ để ngăn mát và mang theo đi làm.",
    caution: "Người dị ứng nấm hoặc hạt, đang mang thai, cho con bú nên hỏi bác sĩ trước. Chè đã nấu cần để lạnh và nên dùng sớm trong 1–2 ngày.",
    affiliateUrl: "https://s.shopee.vn/2BC7SrZXw6",
    brand: "ONICI",
    needs: ["dep-da", "van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    id: "tra-hoa-duong-nhan-chia-goi",
    name: "Trà hoa và quả khô chia sẵn từng gói",
    image: "/images/products/03.jpg",
    priceOriginal: 85000,
    priceSale: 85000,
    shortDesc: "Giá bán: 85.000đ. Trà hoa và quả khô chia sẵn từng gói nhỏ, hãm với nước nóng, không cần nấu.",
    benefits: ["Chia sẵn từng gói nhỏ", "Hãm nước nóng, không cần nấu", "Tiện mang đi làm"],
    ingredients: "Ảnh của người bán cho thấy hoa nhài, hoa cúc, nụ hoa hồng, táo đỏ thái lát, kỷ tử, long nhãn, đường phèn và lá thảo mộc khô. Thành phần và khối lượng chính xác: xem trên bao bì.",
    whoFor: "Người cần đồ uống pha nhanh tại chỗ làm, thích hương hoa.",
    howToBrew: "Cách pha phổ biến cho trà hoa: 1 gói với khoảng 200–300ml nước 85–90°C, đậy nắp hãm 5–7 phút; có thể chế thêm nước lần hai. Ưu tiên hướng dẫn trên bao bì.",
    experience: "Vị ngọt đến từ long nhãn, táo đỏ và đường phèn; nếu muốn ít ngọt hãy pha nhiều nước hơn.",
    caution: "Các công dụng trong tên sản phẩm là cách người bán đặt, chúng tôi chưa kiểm chứng; không nên xem đây là sản phẩm giảm cân. Người dị ứng phấn hoa, đang mang thai hoặc đang dùng thuốc nên hỏi bác sĩ.",
    affiliateUrl: "https://s.shopee.vn/110A5HGE2M",
    needs: ["dep-da", "ngu-ngon", "van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    id: "combo-4kg-che-duong-nhan-14-vi",
    shortName: "Combo 4kg nguyên liệu chè dưỡng nhan 14 vị (5 set)",
    name: "Combo 4kg nguyên liệu chè dưỡng nhan (5 set 800g) 14 vị, set nấu chè dưỡng nhan",
    image: "/images/products/04.jpg",
    priceOriginal: 525000,
    priceSale: 439000,
    shortDesc: "Giá bán: 439.000đ. Combo 4kg nguyên liệu chè tuyết yến dưỡng nhan 14 vị, gồm 5 set 800g.",
    benefits: ["5 set x 800g, 14 vị", "Tặng 5 túi tuyết yến và 5 túi hạt chia (theo ảnh người bán)", "Khoảng 110.000đ/kg theo giá đang ghi"],
    ingredients: "5 set, mỗi set 800g gồm 14 vị, kèm quà tặng tuyết yến và hạt chia. Trong ảnh túi nguyên liệu thấy rõ táo đỏ. Danh sách đủ 14 vị: xem trên bao bì.",
    whoFor: "Gia đình nấu chè thường xuyên hoặc người đã từng dùng và muốn mua số lượng lớn.",
    howToBrew: "Cách nấu phổ biến cho set chè dưỡng nhan: ngâm riêng tuyết yến hoặc nhựa đào (nếu có) theo thời gian ghi trên gói rồi nhặt sạch tạp chất; rửa các nguyên liệu khô; ninh hạt sen, táo đỏ trước khoảng 20–30 phút trên lửa nhỏ, sau đó thêm phần còn lại và nêm đường phèn sau cùng. Nếu bao bì có hướng dẫn khác, hãy làm theo bao bì.",
    experience: "Mở từng set một để nấu, các set còn lại giữ kín cho đến khi dùng.",
    caution: "Khối lượng lớn: để nơi khô, tránh nắng, kiểm tra hạn dùng và bỏ nếu có mốc hoặc mùi lạ. Phụ nữ mang thai hoặc người đang điều trị bệnh nên hỏi bác sĩ.",
    affiliateUrl: "https://s.shopee.vn/4qCseh5TIq",
    brand: "Vmart 569",
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  },
  {
    id: "che-duong-nhan-that-bach-am",
    shortName: "Set chè thất bạch ẩm kiểu Quảng Đông, Tiệm An Lạc",
    name: "Chè dưỡng nhan Quảng Đông, set thất bạch ẩm, nguyên liệu dưỡng nhan tự nhiên, dễ nấu",
    image: "/images/products/05.jpg",
    priceOriginal: 80000,
    priceSale: 70000,
    shortDesc: "Giá bán: 70.000đ. Set nguyên liệu thất bạch ẩm (chè Quảng Đông) của Tiệm An Lạc, gồm các vị màu trắng, dùng để nấu.",
    benefits: ["Công thức thất bạch ẩm kiểu Quảng Đông", "Giá thấp nhất trong danh mục", "Vị thanh, tự chỉnh độ ngọt"],
    ingredients: "Theo ảnh người bán, set gồm các nguyên liệu màu trắng như nấm tuyết, hạt sen, bách hợp, ý dĩ, phục linh, hoài sơn và hạnh nhân lát. Định lượng từng vị: xem trên bao bì.",
    whoFor: "Người muốn thử chè dưỡng nhan vị thanh, ít ngọt, với chi phí thấp.",
    howToBrew: "Cách nấu phổ biến: rửa sạch, ngâm nấm tuyết và hạt sen khoảng 30 phút (ý dĩ có thể ngâm lâu hơn), ninh lửa nhỏ 45–60 phút đến khi mềm, nêm đường phèn sau cùng. Ưu tiên hướng dẫn trên bao bì.",
    experience: "Món chè màu trắng, vị nhẹ, không dùng táo đỏ để tạo ngọt nên độ ngọt phụ thuộc lượng đường bạn thêm.",
    caution: "Ý dĩ thường được khuyên tránh khi mang thai. Người dị ứng hạnh nhân hoặc các loại hạt không nên dùng.",
    affiliateUrl: "https://s.shopee.vn/9pbYcH89uz",
    brand: "Tiệm An Lạc",
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  },
  {
    id: "combo-2-set-che-duong-nhan-15-vi-phuong-nguyen",
    shortName: "Combo 2 set chè dưỡng nhan 15 vị Phương Nguyên 500g",
    name: "Combo 2 set chè dưỡng nhan 15 vị 500g Phương Nguyên - Tặng 6 quà (2 tuyết yến, 2 đông trùng, 2 hạt chia)",
    image: "/images/products/06.jpg",
    priceOriginal: 150000,
    priceSale: 105000,
    shortDesc: "Giá bán: 105.000đ. Combo 2 set chè dưỡng nhan 15 vị Phương Nguyên, tặng 6 quà: 2 tuyết yến, 2 đông trùng, 2 hạt chia.",
    benefits: ["2 set, công thức 15 vị", "Tặng 2 tuyết yến, 2 đông trùng, 2 hạt chia", "Mỗi nguyên liệu đóng túi riêng"],
    ingredients: "15 vị đóng thành từng túi nhỏ, kèm quà tặng tuyết yến, đông trùng và hạt chia. Trong ảnh thấy táo đỏ, táo đỏ thái lát và lá dứa. Danh sách đủ 15 vị: xem trên bao bì.",
    whoFor: "Người muốn tự chọn bỏ bớt vị không thích nhờ các túi tách riêng, hoặc mua để biếu.",
    howToBrew: "Cách nấu phổ biến cho set chè dưỡng nhan: ngâm riêng tuyết yến hoặc nhựa đào (nếu có) theo thời gian ghi trên gói rồi nhặt sạch tạp chất; rửa các nguyên liệu khô; ninh hạt sen, táo đỏ trước khoảng 20–30 phút trên lửa nhỏ, sau đó thêm phần còn lại và nêm đường phèn sau cùng. Nếu bao bì có hướng dẫn khác, hãy làm theo bao bì. Lá dứa cho vào gần cuối để giữ mùi thơm.",
    experience: "Vì từng vị tách túi, bạn có thể giảm hoặc bỏ một nguyên liệu trước khi nấu.",
    caution: "Người dị ứng nấm, đang mang thai, cho con bú hoặc đang điều trị bệnh nên hỏi bác sĩ. Xem kỹ hạn dùng và bảo quản kín.",
    affiliateUrl: "https://s.shopee.vn/AAEP17McAc",
    brand: "Phương Nguyên",
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  }
];

export const posts: BlogPost[] = [
  {
    slug: "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau",
    title: "Trà dưỡng nhan cho người mới: nên bắt đầu từ đâu?",
    description: "Hướng dẫn chọn trà dưỡng nhan cho người mới, từ thành phần đến cách uống để dễ duy trì.",
    category: "tra-duong-nhan",
    relatedSlugs: ["tra-duong-nhan-la-gi", "cach-pha-tra-duong-nhan-dung-chuan", "6-cong-thuc-tra-duong-nhan-de-uong-moi-ngay", "uong-tra-duong-nhan-luc-nao-la-tot-nhat", "review-tra-goji-tao-do-hoa-cuc-co-hop-da-xam"],
    intro: "Nếu bạn mới tìm hiểu trà dưỡng nhan, điều quan trọng nhất là bắt đầu đơn giản: chọn vị dễ uống, lịch uống cố định và theo dõi cơ thể trong 2-3 tuần.",
    toc: ["Chọn trà dưỡng nhan theo mục tiêu", "Thành phần nên ưu tiên", "Lịch uống cho người mới"],
    quickSummary: ["Bắt đầu từ trà vị dịu, ít thành phần.", "Uống đều 1-2 ly mỗi ngày.", "Theo dõi phản ứng da và giấc ngủ."],
    bestFor: ["Người mới bắt đầu với trà dưỡng nhan.", "Người cần routine dễ duy trì."],
    notFor: ["Người muốn hiệu quả tức thì sau 1-2 ngày.", "Người có bệnh nền cần chỉ định chuyên môn."],
    sections: [
      { heading: "Chọn trà theo mục tiêu chính", subheading: "Đẹp da, thư giãn hay tiện lợi: chọn mục tiêu trước", points: ["Muốn đẹp da: ưu tiên táo đỏ, kỷ tử, hoa cúc", "Muốn thư giãn: có thể thêm nhài hoặc tâm sen", "Muốn tiện lợi: chọn dạng túi lọc"] },
      { heading: "Thành phần nên ưu tiên", subheading: "Đọc nhãn: nguồn gốc, hương liệu và lượng đường", points: ["Nhãn rõ ràng, nguồn gốc minh bạch", "Ít hương liệu tổng hợp", "Ít đường hoặc không thêm đường"] },
      { heading: "Lịch uống dễ duy trì", subheading: "Lịch 2 ly mỗi ngày trong 14 ngày đầu", points: ["1 ly sáng sau ăn nhẹ", "1 ly chiều trước 17h", "Duy trì tối thiểu 14 ngày"] }
    ],
    faqs: [
      { question: "Người mới nên uống mấy ly mỗi ngày?", answer: "Thường 1-2 ly là mức dễ duy trì và dễ theo dõi phản ứng cơ thể." },
      { question: "Uống trà dưỡng nhan có cần kiêng gì không?", answer: "Nên hạn chế uống quá ngọt và giữ lịch sinh hoạt ổn định để dễ theo dõi cơ thể." },
      { question: "Bao lâu thì thấy phù hợp?", answer: "Không có mốc chung. Bạn có thể theo dõi 2-3 tuần để xem loại trà có hợp khẩu vị và cơ địa không." }
    ],
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "6-cong-thuc-tra-duong-nhan-de-uong-moi-ngay",
    title: "6 công thức trà dưỡng nhan dễ uống mỗi ngày",
    description: "Tổng hợp 6 công thức trà dưỡng nhan đơn giản, dễ pha và phù hợp người bận rộn.",
    category: "tra-duong-nhan",
    relatedSlugs: ["cach-pha-tra-duong-nhan-dung-chuan", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau", "review-tra-goji-tao-do-hoa-cuc-co-hop-da-xam", "routine-uong-tra-duong-nhan-21-ngay-cho-da-sang"],
    intro: "Bạn không cần công thức cầu kỳ để bắt đầu uống trà dưỡng nhan. 6 gợi ý dưới đây ưu tiên dễ pha, dễ uống và tiết kiệm thời gian.",
    toc: ["Tiêu chí chọn công thức", "Top 6 công thức", "Mẹo chuẩn bị nhanh"],
    sections: [
      { heading: "Tiêu chí chọn công thức", subheading: "Công thức dễ uống, pha dưới 10 phút", points: ["Vị thanh dễ uống", "Nguyên liệu dễ mua", "Pha nhanh dưới 10 phút"] },
      { heading: "Top 6 công thức gợi ý", subheading: "Sáu cách phối táo đỏ, kỷ tử và hoa khô", points: ["Kỷ tử táo đỏ hoa cúc", "Hoa hồng táo đỏ", "Gạo lứt hoa hồng", "Cam thảo hoa cúc", "Nhài kỷ tử tâm sen", "Túi lọc dưỡng nhan tổng hợp"] },
      { heading: "Mẹo chuẩn bị nhanh", subheading: "Chia sẵn nguyên liệu để mang đi làm", points: ["Chia sẵn nguyên liệu theo tuần", "Dùng bình giữ nhiệt nhỏ", "Giữ lịch uống cố định"] }
    ],
    faqs: [
      { question: "Có cần thay công thức mỗi ngày không?", answer: "Không bắt buộc, bạn có thể giữ 1-2 công thức hợp khẩu vị để duy trì lâu dài." },
      { question: "Uống lạnh được không?", answer: "Có thể, nhưng bản ấm thường dễ uống và phù hợp routine thư giãn hơn." },
      { question: "Người bận rộn nên chọn loại nào?", answer: "Túi lọc dưỡng nhan hoặc mix táo đỏ-kỷ tử là lựa chọn nhanh và ổn định." }
    ],
    needs: ["dep-da", "van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "uong-tra-duong-nhan-luc-nao-la-tot-nhat",
    title: "Uống trà dưỡng nhan lúc nào là tốt nhất?",
    description: "Khung giờ uống trà dưỡng nhan theo mục tiêu: đẹp da, thanh lọc và thư giãn.",
    category: "kien-thuc-duong-nhan",
    relatedSlugs: ["lich-uong-tra-duong-nhan-sang-trua-toi", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau", "routine-uong-tra-duong-nhan-21-ngay-cho-da-sang"],
    intro: "Chọn khung giờ cố định giúp bạn dễ duy trì thói quen uống trà. Quan trọng là uống đều và không quá sát giờ ngủ.",
    toc: ["Khung giờ sáng", "Khung giờ chiều", "Khung giờ tối"],
    sections: [
      { heading: "Buổi sáng", subheading: "Uống trà sau bữa sáng nhẹ", points: ["Uống sau ăn nhẹ", "Ưu tiên trà vị thanh", "Không uống quá đậm"] },
      { heading: "Buổi chiều", subheading: "Ly trà buổi chiều trước 17h", points: ["Uống trước 17h", "Có thể thay cho đồ uống ngọt", "Giữ đủ nước trong ngày"] },
      { heading: "Buổi tối", subheading: "Trà dịu buổi tối, cách xa giờ ngủ", points: ["Chọn loại dịu nhẹ", "Tránh uống sát giờ ngủ", "Duy trì lượng vừa phải"] }
    ],
    faqs: [
      { question: "Có nên uống khi bụng đói?", answer: "Không nên, bạn nên uống sau ăn nhẹ để cơ thể dễ chịu hơn." },
      { question: "Tối muộn có nên uống không?", answer: "Nên tránh uống quá sát giờ ngủ để hạn chế đi tiểu đêm." },
      { question: "Mỗi ngày uống bao nhiêu là đủ?", answer: "Mức 1-2 ly/ngày thường phù hợp với người mới." }
    ],
    needs: ["ngu-ngon", "van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "kien-thuc-tra-duong-nhan-thanh-phan-va-luu-y",
    title: "Kiến thức trà dưỡng nhan: thành phần và lưu ý quan trọng",
    description: "Tổng hợp kiến thức cần biết về thành phần trà dưỡng nhan và các lưu ý an toàn khi dùng.",
    category: "kien-thuc-duong-nhan",
    relatedSlugs: ["tra-duong-nhan-la-gi", "ai-khong-nen-uong-tra-duong-nhan", "uong-tra-duong-nhan-luc-nao-la-tot-nhat", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau", "review-tra-hoa-hong-lai-kho-co-thuc-su-dep-da"],
    intro: "Hiểu đúng thành phần giúp bạn chọn trà dưỡng nhan phù hợp hơn với cơ địa và mục tiêu chăm sóc da.",
    toc: ["Nhóm thành phần phổ biến", "Cách đọc nhãn", "Lưu ý an toàn"],
    sections: [
      { heading: "Nhóm thành phần phổ biến", subheading: "Táo đỏ, hoa khô và gạo lứt rang", points: ["Táo đỏ, kỷ tử", "Hoa cúc, hoa hồng", "Gạo lứt rang, cam thảo"] },
      { heading: "Cách đọc nhãn sản phẩm", subheading: "Bảng thành phần và hướng dẫn của nhà sản xuất", points: ["Ưu tiên bảng thành phần rõ", "Hạn chế phụ gia quá nhiều", "Xem khuyến nghị dùng từ nhà sản xuất"] },
      { heading: "Lưu ý an toàn", subheading: "Trà thảo mộc không thay thế thuốc", points: ["Không dùng thay thuốc", "Dùng lượng vừa phải", "Theo dõi phản ứng cá nhân"] }
    ],
    faqs: [
      { question: "Trà dưỡng nhan có thay thế skincare không?", answer: "Không. Trà dưỡng nhan là đồ uống, không thay thế việc chăm sóc da." },
      { question: "Có phải ai cũng hợp cùng một loại trà?", answer: "Không, khẩu vị và cơ địa khác nhau nên cần thử lượng nhỏ trước." },
      { question: "Nên mua theo tiêu chí nào?", answer: "Ưu tiên nguồn gốc rõ ràng, thành phần minh bạch và đánh giá có ảnh thật từ người mua." }
    ],
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "routine-uong-tra-duong-nhan-21-ngay-cho-da-sang",
    title: "Routine uống trà dưỡng nhan 21 ngày dễ duy trì",
    description: "Lộ trình 21 ngày kết hợp uống trà dưỡng nhan với ngủ đúng giờ và uống đủ nước.",
    category: "routine-dep-da",
    relatedSlugs: ["lich-uong-tra-duong-nhan-sang-trua-toi", "thuc-don-nhe-khi-dung-tra-duong-nhan", "6-cong-thuc-tra-duong-nhan-de-uong-moi-ngay"],
    intro: "Thay vì kỳ vọng nhanh, routine 21 ngày giúp bạn tạo nền tảng: uống đủ nước, uống trà đều và ngủ đúng giờ.",
    toc: ["Tuần 1: làm quen", "Tuần 2: ổn định", "Tuần 3: tối ưu duy trì"],
    sections: [
      { heading: "Tuần 1", subheading: "Làm quen với 1 ly trà mỗi ngày", points: ["Bắt đầu 1 ly/ngày", "Chọn 1 công thức dễ uống", "Theo dõi da và giấc ngủ"] },
      { heading: "Tuần 2", subheading: "Giữ nhịp uống trà và giờ ngủ", points: ["Tăng lên 2 ly/ngày nếu phù hợp", "Giảm đồ uống nhiều đường", "Giữ giờ ngủ ổn định"] },
      { heading: "Tuần 3", subheading: "Chọn công thức hợp khẩu vị để duy trì lâu dài", points: ["Tinh chỉnh công thức hợp nhất", "Duy trì đều 5-6 ngày/tuần", "Kết hợp vận động nhẹ"] }
    ],
    faqs: [
      { question: "Có cần uống đúng 21 ngày liên tục?", answer: "Bạn nên duy trì đều, nếu bỏ 1 ngày thì quay lại lịch ngay hôm sau." },
      { question: "Có cần thay đổi loại trà mỗi tuần không?", answer: "Không bắt buộc, chỉ cần giữ loại hợp cơ thể và dễ uống." },
      { question: "Routine này phù hợp người bận rộn không?", answer: "Có, vì mỗi lần pha chỉ cần 3-8 phút." }
    ],
    needs: ["dep-da", "ngu-ngon"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "lich-uong-tra-duong-nhan-sang-trua-toi",
    title: "Lịch uống trà dưỡng nhan sáng - trưa - tối dễ áp dụng",
    description: "Gợi ý lịch uống trà dưỡng nhan theo từng khung giờ cho người bận rộn.",
    category: "routine-dep-da",
    relatedSlugs: ["uong-tra-duong-nhan-luc-nao-la-tot-nhat", "routine-uong-tra-duong-nhan-21-ngay-cho-da-sang", "thanh-loc-co-the-bang-tra-thao-moc-7-ngay"],
    intro: "Lịch uống rõ ràng giúp bạn giữ thói quen bền hơn, tránh uống quá dồn vào một khung giờ.",
    toc: ["Khung sáng", "Khung trưa", "Khung tối"],
    sections: [
      { heading: "Khung sáng", subheading: "Buổi sáng: công thức nhẹ sau khi ăn", points: ["Uống sau bữa sáng", "Ưu tiên công thức nhẹ", "Không pha quá đậm"] },
      { heading: "Khung trưa", subheading: "Buổi trưa: trà không thay nước lọc", points: ["Uống sau ăn trưa 30-60 phút", "Bổ sung nước đủ", "Tránh thay thế nước lọc hoàn toàn"] },
      { heading: "Khung tối", subheading: "Buổi tối: uống sớm để không gián đoạn giấc ngủ", points: ["Uống tối sớm", "Ưu tiên trà dịu", "Tránh uống quá sát giờ ngủ"] }
    ],
    faqs: [
      { question: "Có thể chỉ uống buổi tối không?", answer: "Có, nhưng lịch 1 sáng + 1 chiều thường dễ ổn định hơn." },
      { question: "Có nên uống thay nước lọc?", answer: "Không, vẫn cần uống đủ nước lọc trong ngày." },
      { question: "Nên bắt đầu từ khung nào?", answer: "Khung sáng sau ăn nhẹ thường dễ bắt đầu nhất." }
    ],
    needs: ["ngu-ngon", "van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "thuc-don-nhe-khi-dung-tra-duong-nhan",
    title: "Thực đơn nhẹ khi dùng trà dưỡng nhan để tối ưu routine",
    description: "Gợi ý thực đơn nhẹ đi cùng trà dưỡng nhan để thói quen dễ duy trì.",
    category: "routine-dep-da",
    relatedSlugs: ["routine-uong-tra-duong-nhan-21-ngay-cho-da-sang", "uong-tra-duong-nhan-luc-nao-la-tot-nhat", "thanh-loc-co-the-bang-tra-thao-moc-7-ngay"],
    intro: "Trà chỉ là một phần nhỏ. Nền tảng vẫn là ăn uống cân bằng: ít đường, đủ đạm, đủ chất xơ.",
    toc: ["Nguyên tắc ăn nhẹ", "Gợi ý theo bữa", "Mẹo duy trì"],
    sections: [
      { heading: "Nguyên tắc ăn nhẹ", subheading: "Bớt đồ ngọt, thêm rau và đạm nạc", points: ["Giảm đồ ngọt", "Ưu tiên rau và đạm nạc", "Uống đủ nước"] },
      { heading: "Gợi ý theo bữa", subheading: "Ba bữa mẫu đi cùng trà dưỡng nhan", points: ["Sáng: yến mạch + trái cây", "Trưa: cơm vừa đủ + rau", "Tối: bữa nhẹ, ít dầu mỡ"] },
      { heading: "Mẹo duy trì", subheading: "Chuẩn bị bữa trước cho tuần bận rộn", points: ["Chuẩn bị trước 2-3 bữa", "Giữ thực đơn đơn giản", "Theo dõi 1 tuần/lần"] }
    ],
    faqs: [
      { question: "Có cần kiêng tinh bột hoàn toàn?", answer: "Không, bạn chỉ cần cân bằng khẩu phần và ưu tiên tinh bột tốt." },
      { question: "Có thể uống trà ngay sau ăn no không?", answer: "Nên chờ 20-30 phút để cơ thể dễ chịu hơn." },
      { question: "Mục tiêu chính của thực đơn nhẹ là gì?", answer: "Giúp routine dễ duy trì và hỗ trợ cơ thể cân bằng hơn." }
    ],
    needs: ["dep-da", "van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "thanh-loc-co-the-bang-tra-thao-moc-7-ngay",
    title: "Thanh lọc cơ thể bằng trà thảo mộc 7 ngày: lộ trình nhẹ nhàng",
    description: "Lộ trình 7 ngày thanh lọc nhẹ với trà thảo mộc, phù hợp người mới bắt đầu.",
    category: "thanh-loc-co-the",
    relatedSlugs: ["uong-tra-duong-nhan-luc-nao-la-tot-nhat", "review-tra-gao-lut-hoa-hong-co-hop-thanh-loc", "thuc-don-nhe-khi-dung-tra-duong-nhan"],
    intro: "Thanh lọc cơ thể không cần cực đoan. Kế hoạch 7 ngày ưu tiên uống đều, ăn nhẹ và ngủ đúng giờ.",
    toc: ["Mục tiêu 7 ngày", "Lịch uống mẫu", "Những điều cần tránh"],
    sections: [
      { heading: "Mục tiêu 7 ngày", subheading: "Thay đồ uống ngọt bằng trà thảo mộc", points: ["Giảm đồ uống nhiều đường", "Giữ nhịp uống nước ổn định", "Quan sát năng lượng mỗi ngày"] },
      { heading: "Lịch uống mẫu", subheading: "Lịch trà sáng, chiều, tối trong 7 ngày", points: ["Sáng: trà nhẹ sau ăn", "Chiều: 1 ly trước 17h", "Tối: cân nhắc loại dịu"] },
      { heading: "Những điều cần tránh", subheading: "Sai lầm khiến việc thanh lọc phản tác dụng", points: ["Nhịn ăn quá mức", "Uống trà quá đặc", "Kỳ vọng kết quả tức thì"] }
    ],
    faqs: [
      { question: "7 ngày có đủ để thấy khác biệt không?", answer: "7 ngày chủ yếu để tập thói quen, không nên kỳ vọng cơ thể thay đổi rõ." },
      { question: "Có cần tập thể dục trong 7 ngày không?", answer: "Nên kết hợp vận động nhẹ để thói quen dễ duy trì hơn." },
      { question: "Có nên uống 3-4 ly mỗi ngày?", answer: "Không cần, 1-2 ly/ngày thường đã phù hợp với người mới." }
    ],
    needs: ["van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "review-tra-goji-tao-do-hoa-cuc-co-hop-da-xam",
    title: "Trà kỷ tử táo đỏ hoa cúc: có hợp da xạm, ngủ muộn?",
    description: "Gợi ý chọn trà kỷ tử táo đỏ hoa cúc: hương vị thường gặp, cách dùng và đối tượng phù hợp.",
    category: "review-tra-duong-nhan",
    productId: null,
    relatedSlugs: ["so-sanh-cac-loai-tra-duong-nhan", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau", "6-cong-thuc-tra-duong-nhan-de-uong-moi-ngay", "uong-tra-duong-nhan-luc-nao-la-tot-nhat"],
    intro: "Kỷ tử, táo đỏ và hoa cúc là cách phối dễ pha tại nhà, hợp để người mới thử. Bài này tổng hợp thông tin tham khảo, không phải đánh giá sau khi dùng thử.",
    toc: ["Hương vị thường gặp", "Ai nên thử", "Cách dùng gợi ý"],
    quickSummary: ["Vị thanh, ngọt nhẹ.", "Dễ hợp người mới.", "Phù hợp uống sáng hoặc chiều."],
    bestFor: ["Người mới bắt đầu uống trà dưỡng nhan.", "Người cần loại dễ uống, dễ duy trì."],
    notFor: ["Người không hợp vị ngọt tự nhiên.", "Người muốn hiệu quả tức thì."],
    sections: [
      { heading: "Hương vị thường gặp", subheading: "Mùi hoa cúc và vị ngọt của táo đỏ", points: ["Mùi cúc dịu", "Vị táo đỏ nhẹ", "Hậu vị dễ chịu"] },
      { heading: "Ai nên thử", subheading: "Phù hợp người ngủ muộn và người mới", points: ["Người ngủ muộn nhẹ", "Người uống trà lần đầu", "Người cần routine đơn giản"] },
      { heading: "Cách dùng gợi ý", subheading: "Số ly, thời điểm và thời gian theo dõi", points: ["1-2 ly mỗi ngày", "Ưu tiên uống sau ăn", "Duy trì 2-3 tuần"] }
    ],
    faqs: [
      { question: "Loại này có khó uống không?", answer: "Thường khá dễ uống, nhất là với người mới bắt đầu." },
      { question: "Nên uống lúc nào?", answer: "Buổi sáng hoặc chiều là khung giờ dễ duy trì nhất." },
      { question: "Có thể thêm mật ong không?", answer: "Có thể, nhưng nên dùng lượng ít để tránh quá ngọt." }
    ],
    needs: ["dep-da", "ngu-ngon"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "review-tra-hoa-hong-lai-kho-co-thuc-su-dep-da",
    title: "Trà hoa hồng lai khô: có thực sự hỗ trợ đẹp da?",
    description: "Gợi ý về trà hoa hồng lai khô: hương vị thường gặp, cách pha và lưu ý cho người mới.",
    category: "review-tra-duong-nhan",
    productId: null,
    relatedSlugs: ["so-sanh-cac-loai-tra-duong-nhan", "kien-thuc-tra-duong-nhan-thanh-phan-va-luu-y", "routine-uong-tra-duong-nhan-21-ngay-cho-da-sang", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau"],
    intro: "Trà hoa hồng lai khô có hương hoa rõ, thường được pha để uống thư giãn. Có hợp bạn không còn tùy khẩu vị và lịch sinh hoạt. Bài này tổng hợp thông tin tham khảo, không phải đánh giá sau khi dùng thử.",
    toc: ["Điểm mạnh", "Điểm cần cân nhắc", "Cách pha gợi ý"],
    quickSummary: ["Hương hoa rõ.", "Hợp routine tối.", "Nên pha nhạt nếu mới bắt đầu."],
    bestFor: ["Người thích hương hoa.", "Người cần ritual tối thư giãn."],
    notFor: ["Người nhạy với mùi floral.", "Người thích trà vị đậm mạnh."],
    sections: [
      { heading: "Điểm mạnh", subheading: "Hương hoa hồng và thói quen buổi tối", points: ["Mùi thơm dễ nhận biết", "Dễ tạo thói quen uống", "Phù hợp uống chậm buổi tối"] },
      { heading: "Điểm cần cân nhắc", subheading: "Khi mùi hoa hoặc vị đậm không hợp bạn", points: ["Mùi hoa có thể kén người", "Pha quá đậm sẽ gắt", "Không thay thế chăm sóc da tổng thể"] },
      { heading: "Cách pha gợi ý", subheading: "Lượng trà, nước và thời gian ủ", points: ["Pha 3g với 220ml nước nóng", "Ủ 4-6 phút", "Uống tối sớm thay đồ ngọt"] }
    ],
    faqs: [
      { question: "Uống hằng ngày có được không?", answer: "Có thể, với lượng vừa phải và theo dõi phản ứng cá nhân." },
      { question: "Loại này có giúp ngủ ngon không?", answer: "Một số người thấy thư giãn hơn, nhưng không phải thuốc ngủ." },
      { question: "Có nên uống trước ngủ sát giờ?", answer: "Nên tránh quá sát giờ ngủ để hạn chế thức giấc giữa đêm." }
    ],
    needs: ["dep-da", "ngu-ngon"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "review-tra-gao-lut-hoa-hong-co-hop-thanh-loc",
    title: "Trà gạo lứt hoa hồng: có hợp thanh lọc và giữ dáng?",
    description: "Gợi ý chọn trà gạo lứt hoa hồng cho người muốn giảm đồ uống ngọt.",
    category: "review-tra-duong-nhan",
    productId: null,
    relatedSlugs: ["so-sanh-cac-loai-tra-duong-nhan", "thanh-loc-co-the-bang-tra-thao-moc-7-ngay", "thuc-don-nhe-khi-dung-tra-duong-nhan", "6-cong-thuc-tra-duong-nhan-de-uong-moi-ngay"],
    intro: "Nếu bạn muốn một loại trà dễ uống ban ngày và có vị bùi nhẹ, trà gạo lứt hoa hồng là lựa chọn đáng cân nhắc. Bài này tổng hợp thông tin tham khảo, không phải đánh giá sau khi dùng thử.",
    toc: ["Hương vị thường gặp", "Đối tượng phù hợp", "Checklist trước khi mua"],
    quickSummary: ["Vị bùi nhẹ, dễ uống.", "Hợp thay đồ uống ngọt.", "Pha nhanh, tiện mang đi làm."],
    bestFor: ["Người muốn giảm nước ngọt.", "Người thích vị rang dịu nhẹ."],
    notFor: ["Người kỳ vọng hiệu quả giảm cân tức thì.", "Người không hợp mùi gạo rang."],
    sections: [
      { heading: "Hương vị thường gặp", subheading: "Mùi gạo rang và hậu vị", points: ["Mùi rang thơm", "Hậu vị nhẹ", "Ít gắt khi pha đúng"] },
      { heading: "Đối tượng phù hợp", subheading: "Người bận rộn muốn bớt nước ngọt", points: ["Dân văn phòng bận rộn", "Người cần trà uống ban ngày", "Người mới bắt đầu thanh lọc nhẹ"] },
      { heading: "Checklist trước khi mua", subheading: "Ba việc nên kiểm tra trước khi đặt mua", points: ["Kiểm tra thành phần", "Xem phản hồi người dùng", "Bắt đầu gói nhỏ trước"] }
    ],
    faqs: [
      { question: "Có thể dùng buổi tối không?", answer: "Có thể dùng tối sớm, tránh uống quá sát giờ ngủ." },
      { question: "Pha bình lớn trong ngày được không?", answer: "Được, nên dùng trong ngày để giữ hương vị ổn định." },
      { question: "Loại này có đắng không?", answer: "Thường không đắng rõ, thiên vị bùi nhẹ." }
    ],
    needs: ["van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "tra-duong-nhan-la-gi",
    title: "Trà dưỡng nhan là gì? Thành phần và công dụng thường gặp",
    description: "Giải thích trà dưỡng nhan là gì, thường gồm thành phần nào và những công dụng hay được nhắc đến.",
    category: "kien-thuc-duong-nhan",
    relatedSlugs: ["kien-thuc-tra-duong-nhan-thanh-phan-va-luu-y", "ai-khong-nen-uong-tra-duong-nhan", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau"],
    intro: "Trà dưỡng nhan là tên gọi chung cho các loại trà thảo mộc phối trộn từ nhiều nguyên liệu tự nhiên như kỷ tử, táo đỏ, hoa cúc, hoa hồng. Bài viết tổng hợp thông tin cơ bản để bạn hiểu rõ trước khi bắt đầu dùng.",
    toc: ["Trà dưỡng nhan là gì", "Thành phần thường gặp", "Công dụng thường được nhắc đến"],
    quickSummary: ["Là trà thảo mộc phối trộn nhiều nguyên liệu tự nhiên.", "Thường dùng trong routine chăm sóc sắc đẹp tại nhà.", "Không phải thuốc, không thay thế điều trị y tế."],
    sections: [
      { heading: "Trà dưỡng nhan là gì?", subheading: "Trà thảo mộc phối trộn, không phải thuốc", points: ["Là trà thảo mộc phối trộn nhiều nguyên liệu tự nhiên", "Phổ biến trong routine chăm sóc sắc đẹp tại nhà", "Không phải thuốc, không thay thế điều trị y tế"] },
      { heading: "Thành phần thường gặp", subheading: "Những nguyên liệu hay gặp trong một set", points: ["Kỷ tử, táo đỏ, hoa cúc", "Hoa hồng, cam thảo", "Một số set có thêm đẳng sâm, hoài sơn tùy thương hiệu"] },
      { heading: "Công dụng thường được nhắc đến", subheading: "Thư giãn, làm đẹp và thay đồ uống ngọt", points: ["Một ly ấm có thể giúp bạn thấy thư giãn", "Hay được nhắc đến trong chăm sóc da, nhưng chúng tôi chưa kiểm chứng", "Là lựa chọn thay thế đồ uống nhiều đường"] }
    ],
    faqs: [
      { question: "Trà dưỡng nhan có phải là thuốc không?", answer: "Không, đây là trà thảo mộc hỗ trợ routine hằng ngày, không thay thế thuốc hoặc điều trị y tế." },
      { question: "Uống trà dưỡng nhan có tác dụng ngay không?", answer: "Không nên kỳ vọng tác dụng tức thì. Cảm nhận khác nhau tùy người, và trà không phải thuốc." },
      { question: "Trà dưỡng nhan có chứa caffeine không?", answer: "Đa phần các set thảo mộc phổ biến không có caffeine, nhưng nên kiểm tra thành phần cụ thể trên bao bì." }
    ],
    needs: ["dep-da", "ngu-ngon"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "ai-khong-nen-uong-tra-duong-nhan",
    title: "Ai không nên uống trà dưỡng nhan? Lưu ý quan trọng cần biết",
    description: "Những nhóm người nên thận trọng hoặc hỏi ý kiến chuyên môn trước khi dùng trà dưỡng nhan đều đặn.",
    category: "kien-thuc-duong-nhan",
    relatedSlugs: ["tra-duong-nhan-la-gi", "kien-thuc-tra-duong-nhan-thanh-phan-va-luu-y", "cach-pha-tra-duong-nhan-dung-chuan"],
    intro: "Trà dưỡng nhan phối nhiều loại thảo mộc nên không phải ai cũng hợp. Một số nhóm nên thận trọng hoặc hỏi ý kiến chuyên môn trước khi dùng đều đặn.",
    toc: ["Nhóm nên thận trọng", "Dấu hiệu nên ngừng uống", "Lưu ý khi mới bắt đầu"],
    bestFor: ["Người khỏe mạnh muốn thêm routine thư giãn nhẹ.", "Người muốn thay thế bớt đồ uống nhiều đường."],
    notFor: ["Phụ nữ mang thai hoặc cho con bú chưa hỏi ý kiến bác sĩ.", "Người có bệnh nền đang điều trị dài hạn."],
    sections: [
      { heading: "Nhóm nên thận trọng", subheading: "Mang thai, bệnh nền và tiền sử dị ứng", points: ["Phụ nữ mang thai hoặc đang cho con bú", "Người có bệnh nền hoặc đang dùng thuốc điều trị dài hạn", "Người có tiền sử dị ứng phấn hoa hoặc hoa cúc"] },
      { heading: "Dấu hiệu nên ngừng uống", subheading: "Phản ứng trên da và tiêu hóa cần chú ý", points: ["Nổi mẩn, ngứa da bất thường", "Đau bụng hoặc rối loạn tiêu hóa kéo dài", "Cảm giác khó chịu rõ rệt sau khi uống"] },
      { heading: "Lưu ý khi mới bắt đầu", subheading: "Thử ít trước, hỏi bác sĩ khi đang dùng thuốc", points: ["Thử lượng nhỏ trước khi dùng đều đặn", "Không dùng thay nước lọc hoặc thuốc điều trị", "Hỏi ý kiến bác sĩ nếu đang điều trị bệnh nền"] }
    ],
    faqs: [
      { question: "Phụ nữ mang thai uống trà dưỡng nhan được không?", answer: "Nên hỏi ý kiến bác sĩ trước khi dùng, vì mỗi cơ địa và giai đoạn thai kỳ khác nhau." },
      { question: "Trẻ em có uống được không?", answer: "Không khuyến khích cho trẻ nhỏ dùng nếu chưa có tư vấn chuyên môn." },
      { question: "Đang uống thuốc điều trị có nên dùng thêm trà dưỡng nhan không?", answer: "Nên hỏi ý kiến bác sĩ trước, vì thảo mộc có thể ảnh hưởng đến một số loại thuốc." }
    ],
    needs: ["dep-da"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "cach-pha-tra-duong-nhan-dung-chuan",
    title: "Cách pha trà dưỡng nhan cơ bản để dễ uống",
    description: "Hướng dẫn cách pha trà dưỡng nhan cơ bản, nhiệt độ nước và thời gian hãm hợp lý để trà ngon và dễ uống hơn.",
    category: "tra-duong-nhan",
    relatedSlugs: ["6-cong-thuc-tra-duong-nhan-de-uong-moi-ngay", "tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau", "ai-khong-nen-uong-tra-duong-nhan"],
    intro: "Pha đúng cách giúp trà dưỡng nhan giữ được hương vị và hạn chế vị chát gắt. Dưới đây là các bước cơ bản, dễ áp dụng tại nhà.",
    toc: ["Chuẩn bị trước khi pha", "Các bước pha cơ bản", "Sai lầm thường gặp"],
    quickSummary: ["Dùng nước sôi để nguội bớt trước khi pha.", "Hãm khoảng 3-5 phút tùy khẩu vị.", "Tránh vắt túi trà để không bị chát gắt."],
    sections: [
      { heading: "Chuẩn bị trước khi pha", subheading: "Nhiệt độ nước và ấm pha", points: ["Dùng nước sôi để nguội bớt khoảng 1-2 phút trước khi pha", "Ưu tiên ấm thủy tinh hoặc gốm để giữ hương", "Vệ sinh dụng cụ pha sạch sẽ trước khi dùng"] },
      { heading: "Các bước pha cơ bản", subheading: "Thời gian hãm cho lần một và lần hai", points: ["Cho trà vào ấm, rót nước nóng vừa đủ", "Hãm khoảng 3-5 phút tùy khẩu vị", "Có thể hãm lại lần 2 với thời gian ngắn hơn"] },
      { heading: "Sai lầm thường gặp", subheading: "Vì sao trà bị chát hoặc nhạt", points: ["Dùng nước quá sôi khiến trà dễ chát", "Hãm quá lâu làm mất vị ngọt hậu tự nhiên", "Vắt túi trà mạnh tay gây vị gắt"] }
    ],
    faqs: [
      { question: "Nên pha trà dưỡng nhan bằng nước sôi 100 độ không?", answer: "Nên để nước nguội bớt một chút trước khi pha để tránh vị chát gắt." },
      { question: "Hãm trà bao lâu là hợp lý?", answer: "Thường khoảng 3-5 phút, có thể điều chỉnh theo khẩu vị cá nhân." },
      { question: "Có thể pha lạnh (cold brew) không?", answer: "Có thể, nhiều người thích vị thanh mát hơn khi pha lạnh và ủ trong tủ lạnh vài giờ." }
    ],
    needs: ["van-phong"],
    updatedAt: "30/12/2026"
  },
  {
    slug: "so-sanh-cac-loai-tra-duong-nhan",
    title: "So sánh các loại trà dưỡng nhan phổ biến: nên chọn loại nào?",
    description: "So sánh 6 sản phẩm trà và chè dưỡng nhan theo dạng dùng, thương hiệu, khối lượng và giá để chọn đúng nhu cầu.",
    category: "review-tra-duong-nhan",
    relatedSlugs: ["tra-duong-nhan-cho-nguoi-moi-nen-bat-dau-tu-dau", "review-tra-goji-tao-do-hoa-cuc-co-hop-da-xam", "kien-thuc-tra-duong-nhan-thanh-phan-va-luu-y"],
    intro: "Trong 6 sản phẩm đang được gợi ý, 5 là set nguyên liệu để nấu chè và 1 là trà chia gói để hãm. Muốn pha nhanh ở chỗ làm, hãy chọn trà gói (85.000đ). Muốn thử nấu chè với chi phí thấp, set thất bạch ẩm (70.000đ) hoặc set ONICI (78.000đ) là điểm bắt đầu hợp lý. Nấu cho cả nhà thì cân nhắc combo 4kg (439.000đ).",
    toc: ["Tiêu chí nên so sánh", "So sánh 6 sản phẩm", "Gợi ý theo nhu cầu", "Cách nấu set chè lần đầu", "Lưu ý khi chọn mua"],
    quickSummary: ["Pha nhanh: trà chia gói, không cần nấu.", "Thử lần đầu: set 70.000–83.000đ.", "Dùng nhiều: combo 4kg, khoảng 110.000đ/kg.", "Giá và quà tặng có thể thay đổi, hãy kiểm tra trên trang bán."],
    bestFor: ["Người chưa biết nên mua set nấu hay trà gói.", "Người muốn so sánh giá trước khi đặt."],
    notFor: ["Người cần đánh giá hương vị từ trải nghiệm trực tiếp.", "Người cần tư vấn y tế cho bệnh đang điều trị."],
    sections: [
      { heading: "Tiêu chí nên so sánh", subheading: "Bốn điểm cần xem trước khi nhìn vào giá", body: ["Giá rẻ chưa chắc tiết kiệm, vì mỗi set khác nhau về khối lượng, số vị và cách dùng. Hãy xem lần lượt bốn điểm dưới đây rồi mới so giá."], points: ["Dạng dùng: set phải nấu hay gói chỉ cần hãm", "Số vị và loại nguyên liệu, nhất là vị bạn từng bị dị ứng", "Khối lượng hoặc số chén nấu được", "Thương hiệu, hạn dùng và cách bảo quản ghi trên bao bì"] },
      { heading: "So sánh 6 sản phẩm", subheading: "Thương hiệu, số vị, khối lượng và giá của từng loại", body: ["Thông tin dưới đây lấy từ tên sản phẩm và ảnh của người bán, giá là giá đang ghi trên trang này. Chúng tôi chưa thử nghiệm trong phòng lab và không so sánh công dụng."], points: ["Thiên Nhân 8272: set nấu 14 vị, 500g, có hoa mộc, 83.000đ", "ONICI: set nấu 13 nguyên liệu, khoảng 12–15 chén, 78.000đ", "Trà hoa quả khô chia gói: chỉ cần hãm nước nóng, 85.000đ", "Vmart 569: combo 5 set x 800g, 14 vị, 439.000đ", "Tiệm An Lạc: set thất bạch ẩm vị thanh, 70.000đ", "Phương Nguyên: 2 set 15 vị kèm 6 quà tặng, 105.000đ"] },
      { heading: "Gợi ý theo nhu cầu", subheading: "Nên chọn loại nào khi mới thử, khi bận rộn, khi nấu cho cả nhà", body: ["Nếu bạn chưa từng nấu chè dưỡng nhan, hãy mua một set nhỏ trước. Sau một, hai mẻ bạn sẽ biết mình thích vị ngọt của táo đỏ hay vị thanh của các nguyên liệu trắng.", "Nếu lịch làm việc kín, set nấu dễ bị để quên. Trà chia gói phù hợp hơn vì chỉ cần cốc và nước nóng. Ai vẫn muốn ăn chè có thể nấu một mẻ cuối tuần rồi chia hũ để ngăn mát, dùng trong 1–2 ngày."], points: ["Mới thử: set thất bạch ẩm hoặc ONICI", "Bận rộn: trà chia gói", "Cả nhà dùng thường xuyên: combo 4kg", "Muốn bỏ bớt vị không thích hoặc đem biếu: set Phương Nguyên đóng túi riêng"] },
      { heading: "Cách nấu set chè lần đầu", subheading: "Ngâm, ninh và nêm đường phèn theo thứ tự", body: ["Cách nấu phổ biến cho set chè dưỡng nhan: ngâm riêng tuyết yến hoặc nhựa đào (nếu có) theo thời gian ghi trên gói rồi nhặt sạch tạp chất; rửa các nguyên liệu khô; ninh hạt sen, táo đỏ trước khoảng 20–30 phút trên lửa nhỏ, sau đó thêm phần còn lại và nêm đường phèn sau cùng. Nếu bao bì có hướng dẫn khác, hãy làm theo bao bì."], points: ["Đọc hướng dẫn trên bao bì trước khi ngâm", "Ngâm riêng nguyên liệu dạng nhựa và nhặt sạch tạp chất", "Cho đường sau cùng, nếm rồi mới thêm", "Để nguội, đậy kín và bảo quản lạnh phần chưa dùng"] },
      { heading: "Lưu ý khi chọn mua", subheading: "Kiểm tra gì trên trang bán trước khi đặt", body: ["Giá, quà tặng và phân loại hàng trên sàn thay đổi thường xuyên. Một số tên sản phẩm có nhiều tùy chọn khối lượng, nên hãy chọn đúng phân loại trước khi thanh toán."], points: ["So khối lượng của phân loại đang chọn, không chỉ giá thấp nhất", "Đọc đánh giá có ảnh thật về độ khô và sạch của nguyên liệu", "Kiểm tra hạn dùng khi nhận hàng", "Người mang thai, có bệnh nền hoặc đang dùng thuốc nên hỏi bác sĩ"] }
    ],
    faqs: [
      { question: "Nên mua set lớn hay set nhỏ trước?", answer: "Nếu chưa dùng thử, nên chọn set nhỏ để kiểm tra khẩu vị và phản ứng của cơ thể trước khi mua combo lớn." },
      { question: "Set nấu và trà chia gói khác nhau thế nào?", answer: "Set nấu cần ngâm và ninh, cho ra món chè ăn cả cái. Trà chia gói chỉ cần hãm nước nóng và uống phần nước." },
      { question: "Giá rẻ hơn có đồng nghĩa chất lượng kém hơn không?", answer: "Không hẳn. Hãy so khối lượng, số vị, hạn dùng và đánh giá có ảnh thay vì chỉ so giá." }
    ],
    needs: ["dep-da", "van-phong"],
    updatedAt: "30/12/2026"
  }
];
