/**
 * Marketing Learning Hub – thiết lập tài nguyên Google trong tài khoản của bạn.
 * 1. Mở https://script.google.com/ và tạo dự án mới.
 * 2. Dán toàn bộ mã này, lưu, chạy setupMarketingHub và cấp quyền.
 * 3. Mở nhật ký thực thi (Execution log), sao chép 4 URL.
 * 4. Kiểm tra quyền truy cập và xuất bản biểu mẫu cho đối tượng cần dùng.
 * 5. Dán URL vào 4 ô tương ứng trong Cài đặt website.
 * Tài nguyên mặc định không được chia sẻ công khai bởi mã này.
 * Mỗi tài khoản chỉ tạo một bộ; chạy lại in URL đã lưu.
 */
function setupMarketingHub() {
  const props = PropertiesService.getScriptProperties();
  const saved = props.getProperty('MARKETING_HUB_LINKS');
  if (saved) { Logger.log(saved); return JSON.parse(saved); }
  const lessons = [
  {
    "id": "l1",
    "title": "Tổng quan về Marketing",
    "desc": "Giá trị khách hàng, nhu cầu, trao đổi và vai trò của Marketing.",
    "refs": [
      {
        "label": "American Marketing Association – Definitions of Marketing",
        "url": "https://www.ama.org/the-definition-of-marketing-what-is-marketing/",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Quy trình Marketing",
        "url": "https://openstax.org/books/principles-marketing/pages/1-1-marketing-and-the-marketing-process",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Tổng kết chương 1",
        "url": "https://openstax.org/books/principles-marketing/pages/1-chapter-summary",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l2",
    "title": "Nghiên cứu thị trường",
    "desc": "Xác định vấn đề, thu thập dữ liệu, khảo sát, đối thủ và SWOT.",
    "refs": [
      {
        "label": "U.S. Small Business Administration – Market research and competitive analysis",
        "url": "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Quy trình nghiên cứu thị trường",
        "url": "https://openstax.org/books/principles-marketing/pages/6-3-steps-in-a-successful-marketing-research-plan",
        "lang": "EN"
      },
      {
        "label": "Google Trends – Dữ liệu xu hướng",
        "url": "https://trends.google.com/trends/",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l3",
    "title": "Hành vi người tiêu dùng",
    "desc": "Động cơ, yếu tố ảnh hưởng và hành trình ra quyết định mua.",
    "refs": [
      {
        "label": "OpenStax – Principles of Marketing",
        "url": "https://openstax.org/details/books/principles-marketing",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Hành vi người tiêu dùng",
        "url": "https://openstax.org/books/principles-marketing/pages/3-chapter-summary",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Câu hỏi và đáp án chương 3",
        "url": "https://openstax.org/books/principles-marketing/pages/chapter-3",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l4",
    "title": "Chiến lược STP",
    "desc": "Phân khúc thị trường, chọn thị trường mục tiêu và định vị.",
    "refs": [
      {
        "label": "OpenStax – Principles of Marketing",
        "url": "https://openstax.org/details/books/principles-marketing",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Phân khúc, mục tiêu, định vị",
        "url": "https://openstax.org/books/principles-marketing/pages/5-chapter-summary",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Bài luyện STP",
        "url": "https://openstax.org/books/principles-marketing/pages/chapter-5",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l5",
    "title": "Marketing Mix – 4P và 7P",
    "desc": "Sản phẩm, giá, phân phối, xúc tiến và ba yếu tố mở rộng cho dịch vụ.",
    "refs": [
      {
        "label": "OpenStax – Principles of Marketing",
        "url": "https://openstax.org/details/books/principles-marketing",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Marketing Mix",
        "url": "https://openstax.org/books/principles-marketing/pages/1-chapter-summary",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Chiến lược giá",
        "url": "https://openstax.org/books/principles-marketing/pages/12-chapter-summary",
        "lang": "EN"
      },
      {
        "label": "Canva – Mẫu trình bày Marketing",
        "url": "https://www.canva.com/presentations/templates/marketing/",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l6",
    "title": "Digital Marketing",
    "desc": "SEO, quảng cáo tìm kiếm, mạng xã hội, email và đo lường chuyển đổi.",
    "refs": [
      {
        "label": "Google Search Central – SEO Starter Guide",
        "url": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        "lang": "EN"
      },
      {
        "label": "Google Skillshop – Khóa học Google Ads",
        "url": "https://skillshop.withgoogle.com/googleads/",
        "lang": "EN"
      },
      {
        "label": "HubSpot Academy – Khóa Digital Marketing",
        "url": "https://academy.hubspot.com/courses/digital-marketing",
        "lang": "EN"
      },
      {
        "label": "Google Ads – Hướng dẫn Keyword Planner",
        "url": "https://support.google.com/google-ads/answer/7337243",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Digital Marketing",
        "url": "https://openstax.org/books/principles-marketing/pages/16-chapter-summary",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l7",
    "title": "Content Marketing và thương hiệu",
    "desc": "Nội dung hữu ích, AIDA, nhận diện và tính nhất quán thương hiệu.",
    "refs": [
      {
        "label": "OpenStax – Principles of Marketing",
        "url": "https://openstax.org/details/books/principles-marketing",
        "lang": "EN"
      },
      {
        "label": "HubSpot Academy – Khóa Content Marketing",
        "url": "https://academy.hubspot.com/courses/content-marketing",
        "lang": "EN"
      },
      {
        "label": "Canva – Bộ mẫu chiến dịch",
        "url": "https://www.canva.com/collection/marketing/",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Truyền thông tích hợp",
        "url": "https://openstax.org/books/principles-marketing/pages/13-chapter-summary",
        "lang": "EN"
      }
    ]
  },
  {
    "id": "l8",
    "title": "Lập kế hoạch Marketing và ứng dụng AI",
    "desc": "Mục tiêu SMART, ngân sách, KPI, thử nghiệm và sử dụng AI có trách nhiệm.",
    "refs": [
      {
        "label": "Google Ads Help – About conversion tracking",
        "url": "https://support.google.com/google-ads/answer/1722022",
        "lang": "EN"
      },
      {
        "label": "OpenStax – Cấu trúc kế hoạch Marketing",
        "url": "https://openstax.org/books/principles-marketing/pages/2-3-purpose-and-structure-of-the-marketing-plan",
        "lang": "EN"
      },
      {
        "label": "Google Analytics – Tài khoản thực hành demo",
        "url": "https://support.google.com/analytics/answer/6367342?hl=vi",
        "lang": "VI"
      },
      {
        "label": "Meta Blueprint – Học quảng cáo",
        "url": "https://business.facebook.com/business/learn?locale=en_GB",
        "lang": "EN"
      }
    ]
  }
];
  const questions = [
  {
    "q": "Hoạt động nào thể hiện Marketing hướng khách hàng?",
    "options": [
      "Tìm hiểu nhu cầu rồi thiết kế sản phẩm",
      "Chỉ tăng số lượng quảng cáo",
      "Chỉ giảm chi phí sản xuất",
      "Bỏ qua phản hồi"
    ],
    "answer": 0,
    "explain": "Nghiên cứu nhu cầu là cơ sở tạo giá trị."
  },
  {
    "q": "Cầu khác mong muốn ở yếu tố nào?",
    "options": [
      "Màu sắc",
      "Khả năng chi trả",
      "Địa điểm bán",
      "Số quảng cáo"
    ],
    "answer": 1,
    "explain": "Cầu gắn với khả năng và sự sẵn lòng mua."
  },
  {
    "q": "Giá trị cảm nhận thường so sánh điều gì?",
    "options": [
      "Hai logo",
      "Hai cửa hàng",
      "Lợi ích và chi phí",
      "Hai nhân viên"
    ],
    "answer": 2,
    "explain": "Khách hàng cân nhắc lợi ích và chi phí."
  },
  {
    "q": "Marketing chỉ là quảng cáo.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Marketing còn gồm nghiên cứu, sản phẩm, giá, phân phối và quan hệ khách hàng."
  },
  {
    "q": "Phỏng vấn khách hàng mới cho nghiên cứu là loại dữ liệu nào?",
    "options": [
      "Thứ cấp",
      "Sơ cấp",
      "Dữ liệu giả lập",
      "Không phải dữ liệu"
    ],
    "answer": 1,
    "explain": "Phỏng vấn mới tạo dữ liệu sơ cấp."
  },
  {
    "q": "Yếu tố nào thuộc môi trường bên ngoài trong SWOT?",
    "options": [
      "Kỹ năng nhân viên",
      "Ngân sách nội bộ",
      "Đối thủ mới gia nhập",
      "Chất lượng quy trình"
    ],
    "answer": 2,
    "explain": "Đối thủ mới là một thách thức bên ngoài."
  },
  {
    "q": "Bước đầu tiên của nghiên cứu thị trường?",
    "options": [
      "Xác định vấn đề",
      "Vẽ biểu đồ",
      "Đăng quảng cáo",
      "Viết kết luận"
    ],
    "answer": 0,
    "explain": "Mục tiêu quyết định phương pháp và dữ liệu cần thu thập."
  },
  {
    "q": "Mẫu thuận tiện nhỏ luôn đại diện toàn thị trường.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Mẫu thuận tiện có thể bị sai lệch chọn mẫu."
  },
  {
    "q": "Giai đoạn nào thường bắt đầu quá trình mua?",
    "options": [
      "Sau mua",
      "Đánh giá lựa chọn",
      "Nhận biết nhu cầu",
      "Thanh toán"
    ],
    "answer": 2,
    "explain": "Nhu cầu kích hoạt quá trình tìm giải pháp."
  },
  {
    "q": "Nhận xét của bạn bè thuộc nhóm tác động nào?",
    "options": [
      "Xã hội",
      "Kỹ thuật",
      "Kế toán",
      "Vận tải"
    ],
    "answer": 0,
    "explain": "Nhóm tham khảo có thể ảnh hưởng lựa chọn."
  },
  {
    "q": "Điểm chạm là gì?",
    "options": [
      "Một mức giá",
      "Một tương tác với thương hiệu",
      "Một loại chi phí",
      "Một mẫu khảo sát"
    ],
    "answer": 1,
    "explain": "Điểm chạm có thể là cửa hàng, website hay hỗ trợ khách hàng."
  },
  {
    "q": "Mọi khách hàng luôn đi đủ năm bước theo đúng thứ tự.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Quá trình mua có thể bỏ qua hoặc lặp lại giai đoạn."
  },
  {
    "q": "Chữ S trong STP là gì?",
    "options": [
      "Sales",
      "Segmentation",
      "Service",
      "Search"
    ],
    "answer": 1,
    "explain": "Segmentation nghĩa là phân khúc."
  },
  {
    "q": "Tiêu thức nào là phân khúc hành vi?",
    "options": [
      "Tỉnh thành",
      "Tuổi",
      "Tần suất mua",
      "Giới tính"
    ],
    "answer": 2,
    "explain": "Tần suất mua là hành vi."
  },
  {
    "q": "Định vị tập trung vào điều gì?",
    "options": [
      "Vị trí trong tâm trí khách hàng",
      "Chỉ vị trí kho hàng",
      "Màu sắc bảng tính",
      "Số nhân viên"
    ],
    "answer": 0,
    "explain": "Định vị là khác biệt có ý nghĩa với khách hàng."
  },
  {
    "q": "Phân khúc lớn nhất luôn là mục tiêu tốt nhất.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Cần cân nhắc cạnh tranh và nguồn lực."
  },
  {
    "q": "Yếu tố nào thuộc Place?",
    "options": [
      "Bao bì",
      "Kênh phân phối",
      "Thông điệp quảng cáo",
      "Giá niêm yết"
    ],
    "answer": 1,
    "explain": "Place liên quan cách sản phẩm đến khách hàng."
  },
  {
    "q": "Ba P bổ sung trong 7P là gì?",
    "options": [
      "People, Process, Physical Evidence",
      "Price, Product, Place",
      "Profit, Plan, Policy",
      "Persona, Pay, Post"
    ],
    "answer": 0,
    "explain": "Ba yếu tố bổ sung thường dùng trong Marketing dịch vụ."
  },
  {
    "q": "Đào tạo nhân viên phục vụ thuộc P nào?",
    "options": [
      "Price",
      "Place",
      "People",
      "Promotion"
    ],
    "answer": 2,
    "explain": "People liên quan con người tham gia dịch vụ."
  },
  {
    "q": "Promotion là toàn bộ Marketing Mix.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Promotion chỉ là một thành phần."
  },
  {
    "q": "SEO chủ yếu hướng đến điều gì?",
    "options": [
      "Hiển thị tự nhiên trên tìm kiếm",
      "Mua danh sách email",
      "Tăng giá sản phẩm",
      "In tờ rơi"
    ],
    "answer": 0,
    "explain": "SEO cải thiện khả năng hiển thị tự nhiên."
  },
  {
    "q": "100 lượt nhấp trên 5.000 hiển thị có CTR bao nhiêu?",
    "options": [
      "0,2%",
      "2%",
      "5%",
      "20%"
    ],
    "answer": 1,
    "explain": "100 / 5.000 × 100% = 2%."
  },
  {
    "q": "Chi 300.000 đồng cho 150 lượt nhấp, CPC là?",
    "options": [
      "300 đồng",
      "1.500 đồng",
      "2.000 đồng",
      "45.000 đồng"
    ],
    "answer": 2,
    "explain": "300.000 / 150 = 2.000 đồng."
  },
  {
    "q": "Lượt nhấp luôn đồng nghĩa với đơn hàng.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Lượt nhấp là tương tác, không nhất thiết chuyển đổi."
  },
  {
    "q": "Content Marketing ưu tiên điều gì?",
    "options": [
      "Nội dung có ích cho đối tượng mục tiêu",
      "Đăng càng nhiều càng tốt bất kể chất lượng",
      "Mua đánh giá giả",
      "Chỉ lặp tên thương hiệu"
    ],
    "answer": 0,
    "explain": "Giá trị và sự phù hợp là nền tảng."
  },
  {
    "q": "A trong giai đoạn cuối của AIDA là?",
    "options": [
      "Audience",
      "Awareness",
      "Action",
      "Analysis"
    ],
    "answer": 2,
    "explain": "Action là hành động."
  },
  {
    "q": "CTA nào rõ nhất cho trang đăng ký?",
    "options": [
      "Thật tuyệt",
      "Đăng ký nhận tư vấn",
      "Chúng tôi là số một",
      "Xin chào"
    ],
    "answer": 1,
    "explain": "CTA chỉ rõ hành động mong muốn."
  },
  {
    "q": "Mục tiêu nào phù hợp SMART hơn?",
    "options": [
      "Tăng nhận diện thật nhiều",
      "Đạt 100 lượt đăng ký trong 4 tuần với ngân sách phù hợp",
      "Trở thành số một ngay",
      "Đăng bài tùy hứng"
    ],
    "answer": 1,
    "explain": "Mục tiêu có số đo và thời hạn rõ."
  },
  {
    "q": "Doanh thu quy cho quảng cáo 6 triệu, chi phí 2 triệu; ROAS là?",
    "options": [
      "0,33 lần",
      "2 lần",
      "3 lần",
      "8 lần"
    ],
    "answer": 2,
    "explain": "6 / 2 = 3 lần; không phải lợi nhuận."
  },
  {
    "q": "Khi AI đưa số liệu thị trường, nên làm gì?",
    "options": [
      "Đối chiếu nguồn gốc và thời điểm",
      "Dùng ngay",
      "Tự tạo nguồn",
      "Bỏ ghi chú"
    ],
    "answer": 0,
    "explain": "AI có thể tạo số liệu sai hoặc không có căn cứ."
  },
  {
    "q": "Có thể tải dữ liệu cá nhân khách hàng lên AI bất kể quyền sử dụng.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Phải bảo vệ dữ liệu và tuân thủ quyền sử dụng."
  },
  {
    "q": "Tình huống: Một quán bán đồ uống ngon nhưng giao hàng chậm. Nên cải thiện yếu tố nào trước?",
    "options": [
      "Logo",
      "Phân phối và quy trình giao hàng",
      "Đăng bài nhiều hơn",
      "Tăng giá"
    ],
    "answer": 1,
    "explain": "Điểm nghẽn nằm ở Place và Process."
  },
  {
    "q": "Tình huống: Nhóm muốn dùng AI phân tích danh sách khách hàng có số điện thoại. Nên làm gì?",
    "options": [
      "Tải nguyên danh sách",
      "Chỉ dùng dữ liệu cần thiết đã ẩn danh và được phép",
      "Đăng công khai",
      "Gửi cho người lạ"
    ],
    "answer": 1,
    "explain": "Bảo vệ dữ liệu cá nhân."
  },
  {
    "q": "Tình huống: Quán phỏng vấn 20 sinh viên trước khi mở bán. Kết luận phù hợp?",
    "options": [
      "Toàn bộ sinh viên đều thích sản phẩm",
      "Kết quả phản ánh mẫu và cần khảo sát thêm",
      "Đã biết thị phần toàn thành phố",
      "Không cần phân tích"
    ],
    "answer": 1,
    "explain": "Không suy rộng khi mẫu chưa đại diện."
  },
  {
    "q": "Tình huống: Quảng cáo có CTR cao nhưng ít đơn. Nên làm gì?",
    "options": [
      "Tăng ngân sách ngay",
      "Kiểm tra trang đích, đối tượng, ưu đãi và đo chuyển đổi",
      "Chỉ đổi logo",
      "Dừng mọi đo lường"
    ],
    "answer": 1,
    "explain": "Cần tìm điểm nghẽn sau lượt nhấp."
  },
  {
    "q": "Tình huống: AI đề xuất con số thị phần không kèm nguồn. Nhóm nên làm gì?",
    "options": [
      "Dùng để thuyết phục",
      "Tìm dữ liệu gốc và ghi chưa đủ căn cứ nếu không xác minh được",
      "Tự thêm nguồn giả",
      "Làm tròn số"
    ],
    "answer": 1,
    "explain": "Không trình bày số liệu chưa xác minh như sự thật."
  }
];
  const folder = DriveApp.createFolder('Marketing Learning Hub – Tài liệu học tập');
  const doc = DocumentApp.create('Marketing Learning Hub – Tài liệu và nguồn tham khảo');
  const body = doc.getBody();
  body.appendParagraph('Marketing Learning Hub').setHeading(DocumentApp.ParagraphHeading.TITLE);
  body.appendParagraph('Tài liệu tham khảo, không phải giáo trình chính thức của trường.');
  lessons.forEach(function(l) {
    body.appendParagraph(l.title).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    body.appendParagraph(l.desc);
    l.refs.forEach(function(ref) { body.appendParagraph(ref.label + ': ' + ref.url).editAsText().setLinkUrl(ref.url); });
  });
  doc.saveAndClose();
  DriveApp.getFileById(doc.getId()).moveTo(folder);
  const sheet = SpreadsheetApp.create('Marketing Learning Hub – Quản lý học tập');
  const tab = sheet.getSheets()[0]; tab.setName('Lộ trình');
  const rows = [['Tuần','Chủ đề','Nhiệm vụ','Trạng thái','Ghi chú']].concat(lessons.map(function(l,i){return [i+1,l.title,'Đọc bài, ôn flashcard, làm trắc nghiệm','Chưa học',''];}),[[9,'Ôn tập tổng hợp','Ôn flashcard và làm bài tổng hợp','Chưa học',''],[10,'Tự đánh giá','Hoàn thiện kế hoạch Marketing','Chưa học','']]);
  tab.getRange(1,1,rows.length,5).setValues(rows);
  tab.getRange(1,1,1,5).setFontWeight('bold'); tab.setFrozenRows(1); tab.autoResizeColumns(1,5);
  tab.getRange(2,4,10,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Chưa học','Đang học','Hoàn thành'],true).build());
  DriveApp.getFileById(sheet.getId()).moveTo(folder);
  const quiz = FormApp.create('Marketing Learning Hub – Bài kiểm tra 36 câu');
  quiz.setDescription('Bài kiểm tra tham khảo gồm 36 câu, mỗi câu 1 điểm.').setIsQuiz(true).setCollectEmail(false);
  questions.forEach(function(q,i){
    const item = quiz.addMultipleChoiceItem();
    item.setTitle((i+1)+'. '+q.q).setRequired(true).setPoints(1);
    item.setChoices(q.options.map(function(option,j){return item.createChoice(option,j===q.answer);}));
    const fb = FormApp.createFeedback().setText(q.explain).build();
    item.setFeedbackForCorrect(fb).setFeedbackForIncorrect(fb);
  });
  const feedback = FormApp.create('Marketing Learning Hub – Phản hồi và góp ý');
  feedback.setDescription('Đánh giá trải nghiệm học Marketing theo thang 1–5. Không yêu cầu email.').setCollectEmail(false);
  ['Nội dung bài học','Giao diện','Dễ sử dụng','Công cụ học tập','Bài tập và kiểm tra','Trải nghiệm tổng thể'].forEach(function(s){feedback.addScaleItem().setTitle(s).setBounds(1,5).setLabels('Rất kém','Rất tốt').setRequired(true);});
  feedback.addParagraphTextItem().setTitle('Bạn thích điều gì nhất?');
  feedback.addParagraphTextItem().setTitle('Bạn đề xuất cải thiện điều gì?');
  // Dùng link dành cho người trả lời; kiểm tra và xuất bản từ trình chỉnh sửa Form.
  const links = {drive:folder.getUrl(),forms:quiz.getPublishedUrl(),sheets:sheet.getUrl(),feedbackForm:feedback.getPublishedUrl()};
  props.setProperty('MARKETING_HUB_LINKS',JSON.stringify(links));
  Logger.log(JSON.stringify(links,null,2));
  Logger.log('Chỉnh sửa/kiểm tra xuất bản quiz: '+quiz.getEditUrl());
  Logger.log('Chỉnh sửa/kiểm tra xuất bản phản hồi: '+feedback.getEditUrl());
  return links;
}
