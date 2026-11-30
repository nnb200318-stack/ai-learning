/* Marketing Learning Hub – Nội dung tham khảo, không phải giáo trình chính thức. Ví dụ số liệu đều là giả định. */
window.ALH_DATA = (function () {
  const lessons = [
  {
    "id": "l1",
    "chapter": 1,
    "icon": "monitor-smartphone",
    "minutes": 60,
    "title": "Tổng quan về Marketing",
    "desc": "Giá trị khách hàng, nhu cầu, trao đổi và vai trò của Marketing.",
    "sections": [
      {
        "h": "Marketing là gì?",
        "html": "<p>Marketing bao gồm các hoạt động tìm hiểu nhu cầu, tạo ra, truyền thông và cung cấp giá trị cho khách hàng. Bán hàng và quảng cáo chỉ là một phần của Marketing.</p>"
      },
      {
        "h": "Nhu cầu và giá trị",
        "html": "<p>Nhu cầu là trạng thái thiếu hụt; mong muốn là cách cụ thể để thỏa mãn nhu cầu. Cầu gắn với mong muốn và khả năng chi trả. Giá trị cảm nhận là sự cân nhắc giữa lợi ích nhận được và chi phí bỏ ra.</p>"
      },
      {
        "h": "Định hướng khách hàng",
        "html": "<p>Doanh nghiệp cần xác định khách hàng phục vụ, thiết kế giải pháp phù hợp và xây dựng quan hệ lâu dài. Mức độ hài lòng phụ thuộc vào trải nghiệm thực tế so với kỳ vọng.</p>"
      }
    ],
    "terms": [
      [
        "Nhu cầu",
        "Trạng thái thiếu hụt mà con người muốn thỏa mãn."
      ],
      [
        "Giá trị khách hàng",
        "Lợi ích cảm nhận so với chi phí phải bỏ ra."
      ],
      [
        "Trao đổi",
        "Nhận một thứ mong muốn bằng việc cung cấp thứ có giá trị."
      ]
    ],
    "example": "Một quán cà phê khảo sát sinh viên, thiết kế đồ uống vừa túi tiền, chọn vị trí gần trường và cải thiện dịch vụ thay vì chỉ chạy quảng cáo.",
    "verify": "Phân biệt định nghĩa chuyên ngành với bài quảng cáo dịch vụ. Đối chiếu định nghĩa của AMA.",
    "questions": [
      {
        "q": "Hoạt động nào thể hiện Marketing hướng khách hàng?",
        "a": "Tìm hiểu nhu cầu rồi thiết kế sản phẩm. Nghiên cứu nhu cầu là cơ sở tạo giá trị."
      },
      {
        "q": "Cầu khác mong muốn ở yếu tố nào?",
        "a": "Khả năng chi trả. Cầu gắn với khả năng và sự sẵn lòng mua."
      },
      {
        "q": "Giá trị cảm nhận thường so sánh điều gì?",
        "a": "Lợi ích và chi phí. Khách hàng cân nhắc lợi ích và chi phí."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": ""
    },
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
    "chapter": 2,
    "icon": "refresh-cw",
    "minutes": 60,
    "title": "Nghiên cứu thị trường",
    "desc": "Xác định vấn đề, thu thập dữ liệu, khảo sát, đối thủ và SWOT.",
    "sections": [
      {
        "h": "Quy trình nghiên cứu",
        "html": "<p>Xác định vấn đề và mục tiêu, chọn phương pháp, thu thập dữ liệu, phân tích rồi báo cáo. Câu hỏi nghiên cứu cần cụ thể và tránh dẫn dắt người trả lời.</p>"
      },
      {
        "h": "Dữ liệu sơ cấp và thứ cấp",
        "html": "<p>Dữ liệu sơ cấp được thu thập riêng cho nghiên cứu hiện tại, như khảo sát và phỏng vấn. Dữ liệu thứ cấp đã tồn tại, như báo cáo công khai. Cần xem xét độ đại diện, phương pháp và thời điểm thu thập.</p>"
      },
      {
        "h": "Phân tích SWOT và đối thủ",
        "html": "<p>SWOT gồm điểm mạnh, điểm yếu (nội bộ), cơ hội, thách thức (bên ngoài). So sánh đối thủ theo nhóm khách hàng, giá, sản phẩm, kênh và trải nghiệm. Không suy diễn thị phần khi thiếu dữ liệu.</p>"
      }
    ],
    "terms": [
      [
        "Dữ liệu sơ cấp",
        "Dữ liệu thu thập trực tiếp cho mục tiêu nghiên cứu."
      ],
      [
        "Dữ liệu thứ cấp",
        "Dữ liệu đã có từ nguồn khác."
      ],
      [
        "Mẫu khảo sát",
        "Nhóm đối tượng được lựa chọn để thu thập dữ liệu."
      ]
    ],
    "example": "Một nhóm sinh viên khảo sát nhu cầu mua đồ ăn sáng tại trường, phỏng vấn người bán và so sánh giá các quán. Kết quả chỉ phản ánh mẫu khảo sát, không mặc nhiên đại diện toàn trường.",
    "verify": "Kiểm tra cỡ mẫu, cách chọn mẫu, năm thu thập và nguồn dữ liệu trước khi sử dụng tỷ lệ.",
    "questions": [
      {
        "q": "Phỏng vấn khách hàng mới cho nghiên cứu là loại dữ liệu nào?",
        "a": "Sơ cấp. Phỏng vấn mới tạo dữ liệu sơ cấp."
      },
      {
        "q": "Yếu tố nào thuộc môi trường bên ngoài trong SWOT?",
        "a": "Đối thủ mới gia nhập. Đối thủ mới là một thách thức bên ngoài."
      },
      {
        "q": "Bước đầu tiên của nghiên cứu thị trường?",
        "a": "Xác định vấn đề. Mục tiêu quyết định phương pháp và dữ liệu cần thu thập."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": ""
    },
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
    "chapter": 3,
    "icon": "brain-circuit",
    "minutes": 75,
    "title": "Hành vi người tiêu dùng",
    "desc": "Động cơ, yếu tố ảnh hưởng và hành trình ra quyết định mua.",
    "sections": [
      {
        "h": "Yếu tố tác động",
        "html": "<p>Văn hóa, xã hội, cá nhân và tâm lý có thể ảnh hưởng đến hành vi mua. Không nên giả định mọi người trong cùng một nhóm tuổi đều có sở thích giống nhau.</p>"
      },
      {
        "h": "Quá trình quyết định mua",
        "html": "<p>Mô hình thường gồm nhận biết nhu cầu, tìm kiếm thông tin, đánh giá lựa chọn, quyết định mua và hành vi sau mua. Quá trình thực tế có thể không tuyến tính.</p>"
      },
      {
        "h": "Hành trình và trải nghiệm",
        "html": "<p>Hành trình khách hàng mô tả các điểm tiếp xúc trước, trong và sau mua. Phản hồi, tỷ lệ mua lại và khiếu nại giúp xác định nơi cần cải thiện.</p>"
      }
    ],
    "terms": [
      [
        "Động cơ",
        "Lực thúc đẩy một người hành động để thỏa mãn nhu cầu."
      ],
      [
        "Điểm chạm",
        "Một lần tương tác giữa khách hàng và thương hiệu."
      ],
      [
        "Hành trình khách hàng",
        "Chuỗi trải nghiệm của khách hàng qua các giai đoạn."
      ]
    ],
    "example": "Khi chọn laptop, sinh viên nhận ra nhu cầu học tập, xem đánh giá, so sánh giá và bảo hành, mua rồi đánh giá trải nghiệm sử dụng.",
    "verify": "Dữ liệu hành vi cần có bối cảnh; lượt thích không tự động chứng minh ý định mua.",
    "questions": [
      {
        "q": "Giai đoạn nào thường bắt đầu quá trình mua?",
        "a": "Nhận biết nhu cầu. Nhu cầu kích hoạt quá trình tìm giải pháp."
      },
      {
        "q": "Nhận xét của bạn bè thuộc nhóm tác động nào?",
        "a": "Xã hội. Nhóm tham khảo có thể ảnh hưởng lựa chọn."
      },
      {
        "q": "Điểm chạm là gì?",
        "a": "Một tương tác với thương hiệu. Điểm chạm có thể là cửa hàng, website hay hỗ trợ khách hàng."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": ""
    },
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
    "chapter": 4,
    "icon": "database",
    "minutes": 60,
    "title": "Chiến lược STP",
    "desc": "Phân khúc thị trường, chọn thị trường mục tiêu và định vị.",
    "sections": [
      {
        "h": "Segmentation – Phân khúc",
        "html": "<p>Chia thị trường thành các nhóm có đặc điểm, nhu cầu hoặc hành vi tương đối giống nhau. Các tiêu thức phổ biến gồm địa lý, nhân khẩu học, tâm lý và hành vi.</p>"
      },
      {
        "h": "Targeting – Lựa chọn mục tiêu",
        "html": "<p>Đánh giá quy mô, tiềm năng, khả năng tiếp cận, cạnh tranh và nguồn lực để chọn phân khúc phù hợp. Phân khúc lớn nhất không nhất thiết là tốt nhất.</p>"
      },
      {
        "h": "Positioning – Định vị",
        "html": "<p>Xác định vị trí mong muốn của thương hiệu trong tâm trí khách hàng mục tiêu so với đối thủ. Tuyên bố định vị cần nêu khách hàng, lợi ích khác biệt và lý do để tin.</p>"
      }
    ],
    "terms": [
      [
        "Segmentation",
        "Chia thị trường thành các nhóm khách hàng có đặc điểm chung."
      ],
      [
        "Targeting",
        "Lựa chọn phân khúc doanh nghiệp sẽ phục vụ."
      ],
      [
        "Positioning",
        "Xác lập vị trí khác biệt trong tâm trí khách hàng mục tiêu."
      ]
    ],
    "example": "Quán nước chọn sinh viên cần đồ uống giá hợp lý, định vị bằng thời gian phục vụ nhanh và giá minh bạch gần trường.",
    "verify": "Đối chiếu persona với phỏng vấn hoặc khảo sát thật; ghi rõ giả định chưa được kiểm chứng.",
    "questions": [
      {
        "q": "Chữ S trong STP là gì?",
        "a": "Segmentation. Segmentation nghĩa là phân khúc."
      },
      {
        "q": "Tiêu thức nào là phân khúc hành vi?",
        "a": "Tần suất mua. Tần suất mua là hành vi."
      },
      {
        "q": "Định vị tập trung vào điều gì?",
        "a": "Vị trí trong tâm trí khách hàng. Định vị là khác biệt có ý nghĩa với khách hàng."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": ""
    },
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
    "chapter": 5,
    "icon": "sparkles",
    "minutes": 75,
    "title": "Marketing Mix – 4P và 7P",
    "desc": "Sản phẩm, giá, phân phối, xúc tiến và ba yếu tố mở rộng cho dịch vụ.",
    "sections": [
      {
        "h": "Product và Price",
        "html": "<p>Product gồm lợi ích cốt lõi, tính năng, bao bì, dịch vụ đi kèm. Price là số tiền và điều kiện thanh toán; cần cân nhắc chi phí, giá trị cảm nhận và cạnh tranh.</p>"
      },
      {
        "h": "Place và Promotion",
        "html": "<p>Place là cách đưa sản phẩm đến khách hàng: cửa hàng, thương mại điện tử, trung gian và giao hàng. Promotion là truyền thông như quảng cáo, quan hệ công chúng, khuyến mãi và bán hàng cá nhân.</p>"
      },
      {
        "h": "7P trong dịch vụ",
        "html": "<p>People (con người), Process (quy trình) và Physical Evidence (bằng chứng hữu hình) bổ sung cho 4P. Các yếu tố phải nhất quán với định vị, không tối ưu riêng lẻ mà bỏ qua trải nghiệm.</p>"
      }
    ],
    "terms": [
      [
        "Product",
        "Sản phẩm hoặc dịch vụ giải quyết nhu cầu."
      ],
      [
        "Price",
        "Giá và điều kiện thanh toán."
      ],
      [
        "Place",
        "Kênh phân phối và khả năng tiếp cận sản phẩm."
      ]
    ],
    "example": "Quán cà phê có đồ uống ít đường, giá 25.000 đồng giả định, bán tại quán và qua ứng dụng, truyền thông ưu đãi giờ thấp điểm, đào tạo nhân viên và chuẩn hóa quy trình.",
    "verify": "Các mức giá minh họa không phải số liệu thị trường. Khi lập kế hoạch thật, cần khảo sát giá và chi phí.",
    "questions": [
      {
        "q": "Yếu tố nào thuộc Place?",
        "a": "Kênh phân phối. Place liên quan cách sản phẩm đến khách hàng."
      },
      {
        "q": "Ba P bổ sung trong 7P là gì?",
        "a": "People, Process, Physical Evidence. Ba yếu tố bổ sung thường dùng trong Marketing dịch vụ."
      },
      {
        "q": "Đào tạo nhân viên phục vụ thuộc P nào?",
        "a": "People. People liên quan con người tham gia dịch vụ."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": ""
    },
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
    "chapter": 6,
    "icon": "pen-line",
    "minutes": 60,
    "title": "Digital Marketing",
    "desc": "SEO, quảng cáo tìm kiếm, mạng xã hội, email và đo lường chuyển đổi.",
    "sections": [
      {
        "h": "Các kênh kỹ thuật số",
        "html": "<p>SEO hướng đến khả năng hiển thị tự nhiên trên công cụ tìm kiếm. Quảng cáo tìm kiếm trả phí tiếp cận người dùng theo truy vấn. Mạng xã hội, email và website phục vụ các mục tiêu khác nhau.</p>"
      },
      {
        "h": "Nội dung và chuyển đổi",
        "html": "<p>Chọn kênh theo hành vi khách hàng và mục tiêu. Trang đích cần thông tin rõ ràng, phù hợp thông điệp quảng cáo và có hành động mong muốn. Email cần tôn trọng quyền lựa chọn nhận tin.</p>"
      },
      {
        "h": "Chỉ số đo lường",
        "html": "<p>CTR = lượt nhấp / lượt hiển thị × 100%. CPC = chi phí / lượt nhấp. Tỷ lệ chuyển đổi = số chuyển đổi / số tương tác hoặc phiên phù hợp × 100%. Phải nêu rõ mẫu số và tránh đánh đồng lượt nhấp với doanh thu.</p>"
      }
    ],
    "terms": [
      [
        "SEO",
        "Tối ưu khả năng xuất hiện tự nhiên trên công cụ tìm kiếm."
      ],
      [
        "CTR",
        "Tỷ lệ lượt nhấp trên lượt hiển thị."
      ],
      [
        "CPC",
        "Chi phí trung bình trên mỗi lượt nhấp."
      ]
    ],
    "example": "Chiến dịch giả định có 10.000 lượt hiển thị, 200 lượt nhấp, chi phí 400.000 đồng và 10 đơn: CTR 2%, CPC 2.000 đồng, tỷ lệ chuyển đổi trên lượt nhấp 5%.",
    "verify": "Kiểm tra định nghĩa chỉ số, cửa sổ ghi nhận chuyển đổi và dữ liệu từng nền tảng trước khi so sánh.",
    "questions": [
      {
        "q": "SEO chủ yếu hướng đến điều gì?",
        "a": "Hiển thị tự nhiên trên tìm kiếm. SEO cải thiện khả năng hiển thị tự nhiên."
      },
      {
        "q": "100 lượt nhấp trên 5.000 hiển thị có CTR bao nhiêu?",
        "a": "2%. 100 / 5.000 × 100% = 2%."
      },
      {
        "q": "Chi 300.000 đồng cho 150 lượt nhấp, CPC là?",
        "a": "2.000 đồng. 300.000 / 150 = 2.000 đồng."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": "https://academy.hubspot.com/courses/digital-marketing"
    },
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
    "chapter": 7,
    "icon": "briefcase",
    "minutes": 60,
    "title": "Content Marketing và thương hiệu",
    "desc": "Nội dung hữu ích, AIDA, nhận diện và tính nhất quán thương hiệu.",
    "sections": [
      {
        "h": "Content Marketing",
        "html": "<p>Tạo và phân phối nội dung có ích, phù hợp đối tượng nhằm thu hút và duy trì quan hệ với khách hàng. Chọn chủ đề theo nhu cầu, giai đoạn hành trình và mục tiêu.</p>"
      },
      {
        "h": "Mô hình AIDA",
        "html": "<p>Attention (chú ý), Interest (quan tâm), Desire (mong muốn), Action (hành động) là một khung xây dựng thông điệp. Mô hình là công cụ tham khảo chứ không đảm bảo mọi người mua theo một trình tự.</p>"
      },
      {
        "h": "Xây dựng thương hiệu",
        "html": "<p>Thương hiệu bao gồm nhận diện, lời hứa, trải nghiệm và liên tưởng của khách hàng. Logo chỉ là một thành phần. Nội dung cần nhất quán về thông điệp, giọng điệu và sự trung thực.</p>"
      }
    ],
    "terms": [
      [
        "Content Marketing",
        "Tạo và phân phối nội dung hữu ích cho khách hàng mục tiêu."
      ],
      [
        "AIDA",
        "Attention, Interest, Desire, Action."
      ],
      [
        "CTA",
        "Lời kêu gọi thực hiện hành động cụ thể."
      ]
    ],
    "example": "Một cửa hàng đồ dùng học tập đăng video hướng dẫn chọn sổ, bài so sánh chất liệu và lời mời xem bộ sản phẩm; thông tin sản phẩm cần đúng thực tế.",
    "verify": "Không dùng đánh giá giả, cam kết không có căn cứ hoặc hình ảnh không có quyền sử dụng.",
    "questions": [
      {
        "q": "Content Marketing ưu tiên điều gì?",
        "a": "Nội dung có ích cho đối tượng mục tiêu. Giá trị và sự phù hợp là nền tảng."
      },
      {
        "q": "A trong giai đoạn cuối của AIDA là?",
        "a": "Action. Action là hành động."
      },
      {
        "q": "CTA nào rõ nhất cho trang đăng ký?",
        "a": "Đăng ký nhận tư vấn. CTA chỉ rõ hành động mong muốn."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "https://www.canva.com/presentations/templates/marketing/",
      "video": "https://academy.hubspot.com/courses/content-marketing"
    },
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
    "chapter": 8,
    "icon": "shield-check",
    "minutes": 60,
    "title": "Lập kế hoạch Marketing và ứng dụng AI",
    "desc": "Mục tiêu SMART, ngân sách, KPI, thử nghiệm và sử dụng AI có trách nhiệm.",
    "sections": [
      {
        "h": "Kế hoạch Marketing",
        "html": "<p>Bắt đầu từ phân tích hiện trạng, khách hàng và đối thủ. Đặt mục tiêu SMART (cụ thể, đo được, khả thi, phù hợp, có thời hạn), xây dựng chiến lược STP, Marketing Mix, lịch thực hiện và người phụ trách.</p>"
      },
      {
        "h": "Ngân sách và đánh giá",
        "html": "<p>Phân bổ chi phí theo mục tiêu, theo dõi KPI và điều chỉnh dựa trên dữ liệu. ROAS = doanh thu quy cho quảng cáo / chi phí quảng cáo; ROAS không phải lợi nhuận. Khi thử nghiệm A/B, cần kiểm soát khác biệt và thu đủ dữ liệu.</p>"
      },
      {
        "h": "AI và đạo đức Marketing",
        "html": "<p>AI hỗ trợ gợi ý ý tưởng, phân nhóm chủ đề, lập dàn ý nội dung và phân tích dữ liệu đã ẩn danh. Kiểm tra số liệu, quyền sử dụng nội dung và tính trung thực của thông điệp. Không đưa dữ liệu cá nhân hoặc bí mật kinh doanh vào công cụ khi chưa được phép.</p>"
      }
    ],
    "terms": [
      [
        "SMART",
        "Cụ thể, đo được, khả thi, phù hợp, có thời hạn."
      ],
      [
        "KPI",
        "Chỉ số dùng để theo dõi mục tiêu quan trọng."
      ],
      [
        "ROAS",
        "Doanh thu quy cho quảng cáo chia chi phí quảng cáo."
      ]
    ],
    "example": "Kế hoạch giả định: trong 4 tuần đạt 100 lượt đăng ký, ngân sách quảng cáo 2 triệu đồng; theo dõi chi phí trên mỗi đăng ký, thử hai thông điệp và điều chỉnh theo kết quả.",
    "verify": "Kiểm chứng mọi số liệu AI cung cấp; phân biệt doanh thu, lợi nhuận và dữ liệu giả định.",
    "questions": [
      {
        "q": "Mục tiêu nào phù hợp SMART hơn?",
        "a": "Đạt 100 lượt đăng ký trong 4 tuần với ngân sách phù hợp. Mục tiêu có số đo và thời hạn rõ."
      },
      {
        "q": "Doanh thu quy cho quảng cáo 6 triệu, chi phí 2 triệu; ROAS là?",
        "a": "3 lần. 6 / 2 = 3 lần; không phải lợi nhuận."
      },
      {
        "q": "Khi AI đưa số liệu thị trường, nên làm gì?",
        "a": "Đối chiếu nguồn gốc và thời điểm. AI có thể tạo số liệu sai hoặc không có căn cứ."
      }
    ],
    "materials": {
      "pdf": "https://assets.openstax.org/oscms-prodcms/media/documents/Principles_Marketing-WEB.pdf",
      "slide": "",
      "video": ""
    },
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
  const flashcards = [
  {
    "id": "f1-1",
    "lesson": "l1",
    "q": "Nhu cầu là gì?",
    "a": "Trạng thái thiếu hụt mà con người muốn thỏa mãn.",
    "explain": "Một quán cà phê khảo sát sinh viên, thiết kế đồ uống vừa túi tiền, chọn vị trí gần trường và cải thiện dịch vụ thay vì chỉ chạy quảng cáo."
  },
  {
    "id": "f1-2",
    "lesson": "l1",
    "q": "Giá trị khách hàng là gì?",
    "a": "Lợi ích cảm nhận so với chi phí phải bỏ ra.",
    "explain": "Một quán cà phê khảo sát sinh viên, thiết kế đồ uống vừa túi tiền, chọn vị trí gần trường và cải thiện dịch vụ thay vì chỉ chạy quảng cáo."
  },
  {
    "id": "f1-3",
    "lesson": "l1",
    "q": "Trao đổi là gì?",
    "a": "Nhận một thứ mong muốn bằng việc cung cấp thứ có giá trị.",
    "explain": "Một quán cà phê khảo sát sinh viên, thiết kế đồ uống vừa túi tiền, chọn vị trí gần trường và cải thiện dịch vụ thay vì chỉ chạy quảng cáo."
  },
  {
    "id": "f1-4",
    "lesson": "l1",
    "q": "Marketing là gì?",
    "a": "Quá trình tạo, truyền thông và cung cấp giá trị cho khách hàng.",
    "explain": "Một quán cà phê khảo sát sinh viên, thiết kế đồ uống vừa túi tiền, chọn vị trí gần trường và cải thiện dịch vụ thay vì chỉ chạy quảng cáo."
  },
  {
    "id": "f2-1",
    "lesson": "l2",
    "q": "Dữ liệu sơ cấp là gì?",
    "a": "Dữ liệu thu thập trực tiếp cho mục tiêu nghiên cứu.",
    "explain": "Một nhóm sinh viên khảo sát nhu cầu mua đồ ăn sáng tại trường, phỏng vấn người bán và so sánh giá các quán. Kết quả chỉ phản ánh mẫu khảo sát, không mặc nhiên đại diện toàn trường."
  },
  {
    "id": "f2-2",
    "lesson": "l2",
    "q": "Dữ liệu thứ cấp là gì?",
    "a": "Dữ liệu đã có từ nguồn khác.",
    "explain": "Một nhóm sinh viên khảo sát nhu cầu mua đồ ăn sáng tại trường, phỏng vấn người bán và so sánh giá các quán. Kết quả chỉ phản ánh mẫu khảo sát, không mặc nhiên đại diện toàn trường."
  },
  {
    "id": "f2-3",
    "lesson": "l2",
    "q": "Mẫu khảo sát là gì?",
    "a": "Nhóm đối tượng được lựa chọn để thu thập dữ liệu.",
    "explain": "Một nhóm sinh viên khảo sát nhu cầu mua đồ ăn sáng tại trường, phỏng vấn người bán và so sánh giá các quán. Kết quả chỉ phản ánh mẫu khảo sát, không mặc nhiên đại diện toàn trường."
  },
  {
    "id": "f2-4",
    "lesson": "l2",
    "q": "SWOT là gì?",
    "a": "Phân tích điểm mạnh, điểm yếu, cơ hội và thách thức.",
    "explain": "Một nhóm sinh viên khảo sát nhu cầu mua đồ ăn sáng tại trường, phỏng vấn người bán và so sánh giá các quán. Kết quả chỉ phản ánh mẫu khảo sát, không mặc nhiên đại diện toàn trường."
  },
  {
    "id": "f3-1",
    "lesson": "l3",
    "q": "Động cơ là gì?",
    "a": "Lực thúc đẩy một người hành động để thỏa mãn nhu cầu.",
    "explain": "Khi chọn laptop, sinh viên nhận ra nhu cầu học tập, xem đánh giá, so sánh giá và bảo hành, mua rồi đánh giá trải nghiệm sử dụng."
  },
  {
    "id": "f3-2",
    "lesson": "l3",
    "q": "Điểm chạm là gì?",
    "a": "Một lần tương tác giữa khách hàng và thương hiệu.",
    "explain": "Khi chọn laptop, sinh viên nhận ra nhu cầu học tập, xem đánh giá, so sánh giá và bảo hành, mua rồi đánh giá trải nghiệm sử dụng."
  },
  {
    "id": "f3-3",
    "lesson": "l3",
    "q": "Hành trình khách hàng là gì?",
    "a": "Chuỗi trải nghiệm của khách hàng qua các giai đoạn.",
    "explain": "Khi chọn laptop, sinh viên nhận ra nhu cầu học tập, xem đánh giá, so sánh giá và bảo hành, mua rồi đánh giá trải nghiệm sử dụng."
  },
  {
    "id": "f3-4",
    "lesson": "l3",
    "q": "Hành vi sau mua là gì?",
    "a": "Đánh giá, phản hồi, sử dụng hoặc mua lại sau giao dịch.",
    "explain": "Khi chọn laptop, sinh viên nhận ra nhu cầu học tập, xem đánh giá, so sánh giá và bảo hành, mua rồi đánh giá trải nghiệm sử dụng."
  },
  {
    "id": "f4-1",
    "lesson": "l4",
    "q": "Segmentation là gì?",
    "a": "Chia thị trường thành các nhóm khách hàng có đặc điểm chung.",
    "explain": "Quán nước chọn sinh viên cần đồ uống giá hợp lý, định vị bằng thời gian phục vụ nhanh và giá minh bạch gần trường."
  },
  {
    "id": "f4-2",
    "lesson": "l4",
    "q": "Targeting là gì?",
    "a": "Lựa chọn phân khúc doanh nghiệp sẽ phục vụ.",
    "explain": "Quán nước chọn sinh viên cần đồ uống giá hợp lý, định vị bằng thời gian phục vụ nhanh và giá minh bạch gần trường."
  },
  {
    "id": "f4-3",
    "lesson": "l4",
    "q": "Positioning là gì?",
    "a": "Xác lập vị trí khác biệt trong tâm trí khách hàng mục tiêu.",
    "explain": "Quán nước chọn sinh viên cần đồ uống giá hợp lý, định vị bằng thời gian phục vụ nhanh và giá minh bạch gần trường."
  },
  {
    "id": "f4-4",
    "lesson": "l4",
    "q": "Persona là gì?",
    "a": "Hồ sơ khách hàng điển hình dựa trên dữ liệu hoặc giả định được ghi rõ.",
    "explain": "Quán nước chọn sinh viên cần đồ uống giá hợp lý, định vị bằng thời gian phục vụ nhanh và giá minh bạch gần trường."
  },
  {
    "id": "f5-1",
    "lesson": "l5",
    "q": "Product là gì?",
    "a": "Sản phẩm hoặc dịch vụ giải quyết nhu cầu.",
    "explain": "Quán cà phê có đồ uống ít đường, giá 25.000 đồng giả định, bán tại quán và qua ứng dụng, truyền thông ưu đãi giờ thấp điểm, đào tạo nhân viên và chuẩn hóa quy trình."
  },
  {
    "id": "f5-2",
    "lesson": "l5",
    "q": "Price là gì?",
    "a": "Giá và điều kiện thanh toán.",
    "explain": "Quán cà phê có đồ uống ít đường, giá 25.000 đồng giả định, bán tại quán và qua ứng dụng, truyền thông ưu đãi giờ thấp điểm, đào tạo nhân viên và chuẩn hóa quy trình."
  },
  {
    "id": "f5-3",
    "lesson": "l5",
    "q": "Place là gì?",
    "a": "Kênh phân phối và khả năng tiếp cận sản phẩm.",
    "explain": "Quán cà phê có đồ uống ít đường, giá 25.000 đồng giả định, bán tại quán và qua ứng dụng, truyền thông ưu đãi giờ thấp điểm, đào tạo nhân viên và chuẩn hóa quy trình."
  },
  {
    "id": "f5-4",
    "lesson": "l5",
    "q": "Promotion là gì?",
    "a": "Hoạt động truyền thông và xúc tiến.",
    "explain": "Quán cà phê có đồ uống ít đường, giá 25.000 đồng giả định, bán tại quán và qua ứng dụng, truyền thông ưu đãi giờ thấp điểm, đào tạo nhân viên và chuẩn hóa quy trình."
  },
  {
    "id": "f6-1",
    "lesson": "l6",
    "q": "SEO là gì?",
    "a": "Tối ưu khả năng xuất hiện tự nhiên trên công cụ tìm kiếm.",
    "explain": "Chiến dịch giả định có 10.000 lượt hiển thị, 200 lượt nhấp, chi phí 400.000 đồng và 10 đơn: CTR 2%, CPC 2.000 đồng, tỷ lệ chuyển đổi trên lượt nhấp 5%."
  },
  {
    "id": "f6-2",
    "lesson": "l6",
    "q": "CTR là gì?",
    "a": "Tỷ lệ lượt nhấp trên lượt hiển thị.",
    "explain": "Chiến dịch giả định có 10.000 lượt hiển thị, 200 lượt nhấp, chi phí 400.000 đồng và 10 đơn: CTR 2%, CPC 2.000 đồng, tỷ lệ chuyển đổi trên lượt nhấp 5%."
  },
  {
    "id": "f6-3",
    "lesson": "l6",
    "q": "CPC là gì?",
    "a": "Chi phí trung bình trên mỗi lượt nhấp.",
    "explain": "Chiến dịch giả định có 10.000 lượt hiển thị, 200 lượt nhấp, chi phí 400.000 đồng và 10 đơn: CTR 2%, CPC 2.000 đồng, tỷ lệ chuyển đổi trên lượt nhấp 5%."
  },
  {
    "id": "f6-4",
    "lesson": "l6",
    "q": "Conversion là gì?",
    "a": "Hành động mục tiêu, ví dụ mua hàng hoặc đăng ký.",
    "explain": "Chiến dịch giả định có 10.000 lượt hiển thị, 200 lượt nhấp, chi phí 400.000 đồng và 10 đơn: CTR 2%, CPC 2.000 đồng, tỷ lệ chuyển đổi trên lượt nhấp 5%."
  },
  {
    "id": "f7-1",
    "lesson": "l7",
    "q": "Content Marketing là gì?",
    "a": "Tạo và phân phối nội dung hữu ích cho khách hàng mục tiêu.",
    "explain": "Một cửa hàng đồ dùng học tập đăng video hướng dẫn chọn sổ, bài so sánh chất liệu và lời mời xem bộ sản phẩm; thông tin sản phẩm cần đúng thực tế."
  },
  {
    "id": "f7-2",
    "lesson": "l7",
    "q": "AIDA là gì?",
    "a": "Attention, Interest, Desire, Action.",
    "explain": "Một cửa hàng đồ dùng học tập đăng video hướng dẫn chọn sổ, bài so sánh chất liệu và lời mời xem bộ sản phẩm; thông tin sản phẩm cần đúng thực tế."
  },
  {
    "id": "f7-3",
    "lesson": "l7",
    "q": "CTA là gì?",
    "a": "Lời kêu gọi thực hiện hành động cụ thể.",
    "explain": "Một cửa hàng đồ dùng học tập đăng video hướng dẫn chọn sổ, bài so sánh chất liệu và lời mời xem bộ sản phẩm; thông tin sản phẩm cần đúng thực tế."
  },
  {
    "id": "f7-4",
    "lesson": "l7",
    "q": "Nhận diện thương hiệu là gì?",
    "a": "Hệ thống dấu hiệu như tên, logo, màu sắc và giọng điệu.",
    "explain": "Một cửa hàng đồ dùng học tập đăng video hướng dẫn chọn sổ, bài so sánh chất liệu và lời mời xem bộ sản phẩm; thông tin sản phẩm cần đúng thực tế."
  },
  {
    "id": "f8-1",
    "lesson": "l8",
    "q": "SMART là gì?",
    "a": "Cụ thể, đo được, khả thi, phù hợp, có thời hạn.",
    "explain": "Kế hoạch giả định: trong 4 tuần đạt 100 lượt đăng ký, ngân sách quảng cáo 2 triệu đồng; theo dõi chi phí trên mỗi đăng ký, thử hai thông điệp và điều chỉnh theo kết quả."
  },
  {
    "id": "f8-2",
    "lesson": "l8",
    "q": "KPI là gì?",
    "a": "Chỉ số dùng để theo dõi mục tiêu quan trọng.",
    "explain": "Kế hoạch giả định: trong 4 tuần đạt 100 lượt đăng ký, ngân sách quảng cáo 2 triệu đồng; theo dõi chi phí trên mỗi đăng ký, thử hai thông điệp và điều chỉnh theo kết quả."
  },
  {
    "id": "f8-3",
    "lesson": "l8",
    "q": "ROAS là gì?",
    "a": "Doanh thu quy cho quảng cáo chia chi phí quảng cáo.",
    "explain": "Kế hoạch giả định: trong 4 tuần đạt 100 lượt đăng ký, ngân sách quảng cáo 2 triệu đồng; theo dõi chi phí trên mỗi đăng ký, thử hai thông điệp và điều chỉnh theo kết quả."
  },
  {
    "id": "f8-4",
    "lesson": "l8",
    "q": "A/B test là gì?",
    "a": "So sánh hai phiên bản theo một chỉ số mục tiêu.",
    "explain": "Kế hoạch giả định: trong 4 tuần đạt 100 lượt đăng ký, ngân sách quảng cáo 2 triệu đồng; theo dõi chi phí trên mỗi đăng ký, thử hai thông điệp và điều chỉnh theo kết quả."
  }
];
  const questions = [
  {
    "id": "q1-1",
    "lesson": "l1",
    "type": "mcq",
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
    "id": "q1-2",
    "lesson": "l1",
    "type": "mcq",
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
    "id": "q1-3",
    "lesson": "l1",
    "type": "mcq",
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
    "id": "q1-4",
    "lesson": "l1",
    "type": "tf",
    "q": "Marketing chỉ là quảng cáo.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Marketing còn gồm nghiên cứu, sản phẩm, giá, phân phối và quan hệ khách hàng."
  },
  {
    "id": "q2-1",
    "lesson": "l2",
    "type": "mcq",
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
    "id": "q2-2",
    "lesson": "l2",
    "type": "mcq",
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
    "id": "q2-3",
    "lesson": "l2",
    "type": "mcq",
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
    "id": "q2-4",
    "lesson": "l2",
    "type": "tf",
    "q": "Mẫu thuận tiện nhỏ luôn đại diện toàn thị trường.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Mẫu thuận tiện có thể bị sai lệch chọn mẫu."
  },
  {
    "id": "q3-1",
    "lesson": "l3",
    "type": "mcq",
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
    "id": "q3-2",
    "lesson": "l3",
    "type": "mcq",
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
    "id": "q3-3",
    "lesson": "l3",
    "type": "mcq",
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
    "id": "q3-4",
    "lesson": "l3",
    "type": "tf",
    "q": "Mọi khách hàng luôn đi đủ năm bước theo đúng thứ tự.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Quá trình mua có thể bỏ qua hoặc lặp lại giai đoạn."
  },
  {
    "id": "q4-1",
    "lesson": "l4",
    "type": "mcq",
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
    "id": "q4-2",
    "lesson": "l4",
    "type": "mcq",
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
    "id": "q4-3",
    "lesson": "l4",
    "type": "mcq",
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
    "id": "q4-4",
    "lesson": "l4",
    "type": "tf",
    "q": "Phân khúc lớn nhất luôn là mục tiêu tốt nhất.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Cần cân nhắc cạnh tranh và nguồn lực."
  },
  {
    "id": "q5-1",
    "lesson": "l5",
    "type": "mcq",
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
    "id": "q5-2",
    "lesson": "l5",
    "type": "mcq",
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
    "id": "q5-3",
    "lesson": "l5",
    "type": "mcq",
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
    "id": "q5-4",
    "lesson": "l5",
    "type": "tf",
    "q": "Promotion là toàn bộ Marketing Mix.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Promotion chỉ là một thành phần."
  },
  {
    "id": "q6-1",
    "lesson": "l6",
    "type": "mcq",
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
    "id": "q6-2",
    "lesson": "l6",
    "type": "mcq",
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
    "id": "q6-3",
    "lesson": "l6",
    "type": "mcq",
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
    "id": "q6-4",
    "lesson": "l6",
    "type": "tf",
    "q": "Lượt nhấp luôn đồng nghĩa với đơn hàng.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Lượt nhấp là tương tác, không nhất thiết chuyển đổi."
  },
  {
    "id": "q7-1",
    "lesson": "l7",
    "type": "mcq",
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
    "id": "q7-2",
    "lesson": "l7",
    "type": "mcq",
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
    "id": "q7-3",
    "lesson": "l7",
    "type": "mcq",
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
    "id": "q8-1",
    "lesson": "l8",
    "type": "mcq",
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
    "id": "q8-2",
    "lesson": "l8",
    "type": "mcq",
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
    "id": "q8-3",
    "lesson": "l8",
    "type": "mcq",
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
    "id": "q8-4",
    "lesson": "l8",
    "type": "tf",
    "q": "Có thể tải dữ liệu cá nhân khách hàng lên AI bất kể quyền sử dụng.",
    "options": [
      "Đúng",
      "Sai"
    ],
    "answer": 1,
    "explain": "Phải bảo vệ dữ liệu và tuân thủ quyền sử dụng."
  },
  {
    "id": "c1",
    "lesson": "l5",
    "type": "mcq",
    "group": "case",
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
    "id": "c2",
    "lesson": "l8",
    "type": "mcq",
    "group": "case",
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
    "id": "c3",
    "lesson": "l2",
    "type": "mcq",
    "group": "case",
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
    "id": "c4",
    "lesson": "l6",
    "type": "mcq",
    "group": "case",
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
    "id": "c5",
    "lesson": "l8",
    "type": "mcq",
    "group": "case",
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
  const essays = [
  {
    "id": "e1",
    "lesson": "l2",
    "title": "Nghiên cứu thị trường cho quán cà phê",
    "q": "Thiết kế kế hoạch nghiên cứu nhu cầu đồ uống của sinh viên quanh trường; nêu mục tiêu, phương pháp, cách chọn mẫu và hạn chế.",
    "rubric": [
      "Xác định mục tiêu rõ",
      "Phương pháp phù hợp",
      "Nêu cách chọn mẫu và hạn chế",
      "Đề xuất cách phân tích"
    ],
    "reference": "Xác định nhu cầu, mức giá chấp nhận và giờ mua; khảo sát kết hợp phỏng vấn; chọn mẫu đa dạng theo khung giờ, ghi rõ hạn chế mẫu thuận tiện; tổng hợp tần suất và phản hồi mở."
  },
  {
    "id": "e2",
    "lesson": "l5",
    "title": "Xây dựng Marketing Mix cho dịch vụ",
    "q": "Đề xuất 7P cho một quán cà phê phục vụ sinh viên. Giải thích sự nhất quán với định vị.",
    "rubric": [
      "Đủ bảy yếu tố",
      "Phù hợp đối tượng",
      "Giải thích sự nhất quán",
      "Có ví dụ khả thi"
    ],
    "reference": "Sản phẩm phù hợp nhu cầu; giá minh bạch; kênh gần trường; truyền thông đúng đối tượng; nhân viên thân thiện; quy trình nhanh; không gian sạch sẽ. Mọi yếu tố hỗ trợ định vị tiện lợi, vừa túi tiền."
  },
  {
    "id": "e3",
    "lesson": "l8",
    "title": "Kế hoạch Marketing có đo lường",
    "q": "Lập kế hoạch Marketing 4 tuần cho sản phẩm tự chọn. Nêu SMART, STP, kênh, ngân sách, KPI và nguyên tắc dùng AI.",
    "rubric": [
      "Mục tiêu đo được",
      "STP và kênh phù hợp",
      "Ngân sách và KPI rõ",
      "Nêu nguyên tắc kiểm chứng và bảo mật"
    ],
    "reference": "Ví dụ giả định: 100 đăng ký trong 4 tuần; nhắm sinh viên; dùng mạng xã hội và trang đích; phân bổ 2 triệu đồng; theo dõi chi phí/đăng ký và tỷ lệ chuyển đổi; kiểm chứng dữ liệu AI, không tải thông tin cá nhân."
  }
];
  const promptTasks = [
  {
    "id": "p1",
    "title": "Phân tích khách hàng mục tiêu",
    "task": "Viết prompt nhờ AI xây dựng giả thuyết persona cho quán nước gần trường.",
    "sample": "Bạn là trợ lý nghiên cứu Marketing. Từ dữ liệu khảo sát ẩn danh tôi cung cấp, hãy lập 2 persona gồm nhu cầu, rào cản, hành vi mua và kênh tiếp cận. Trình bày bảng, phân biệt dữ liệu thật và giả định; không tự tạo số liệu. Dữ liệu: [dán dữ liệu]."
  },
  {
    "id": "p2",
    "title": "Lên kế hoạch nội dung",
    "task": "Viết prompt tạo lịch nội dung 7 ngày cho cửa hàng đồ dùng học tập.",
    "sample": "Bạn là trợ lý Content Marketing. Đối tượng là sinh viên năm nhất, mục tiêu tăng lượt truy cập trang sản phẩm. Lập bảng 7 ngày gồm chủ đề, kênh, định dạng, CTA và KPI. Không dùng cam kết thiếu căn cứ; ghi rõ thông tin cần bổ sung."
  },
  {
    "id": "p3",
    "title": "Kiểm chứng số liệu thị trường",
    "task": "Viết prompt nhờ AI hướng dẫn kiểm chứng một số liệu thị phần.",
    "sample": "Tách khẳng định thị phần sau thành các yếu tố cần xác minh: ngành, địa bàn, kỳ đo, đơn vị và phương pháp. Đề xuất từ khóa và nguồn gốc phù hợp. Không kết luận khi chưa có bằng chứng: [dán khẳng định]."
  }
];
  const socratic = [
  {
    "id": "s1",
    "lesson": "l5",
    "title": "Giảm giá có luôn là lựa chọn tốt?",
    "prompt": "Quán muốn thu hút khách bằng giảm giá liên tục. Hãy xem xét tác động.",
    "steps": [
      {
        "q": "Giảm giá có thể tạo lợi ích gì?",
        "hints": [
          "Nghĩ về nhu cầu thử sản phẩm.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Thu hút khách và kích thích dùng thử",
            "words": [
              "thu hut",
              "dung thu",
              "mua",
              "nhu cau"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Khách có quay lại khi hết ưu đãi không?"
      },
      {
        "q": "Chi phí và định vị bị tác động thế nào?",
        "hints": [
          "Nghĩ về biên lợi nhuận.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Biên lợi nhuận và giá trị cảm nhận",
            "words": [
              "loi nhuan",
              "dinh vi",
              "chi phi",
              "gia tri"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Nếu đối thủ cũng giảm giá thì sao?"
      },
      {
        "q": "Có cách nào tạo giá trị khác?",
        "hints": [
          "Nghĩ đến dịch vụ và sản phẩm.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Cải thiện giá trị thay vì chỉ giảm giá",
            "words": [
              "dich vu",
              "san pham",
              "chat luong",
              "gia tri"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Bạn sẽ đo hiệu quả thế nào?"
      }
    ],
    "summary": [
      "Thu hút khách và kích thích dùng thử",
      "Biên lợi nhuận và giá trị cảm nhận",
      "Cải thiện giá trị thay vì chỉ giảm giá"
    ]
  },
  {
    "id": "s2",
    "lesson": "l8",
    "title": "AI có thể thay thế nghiên cứu thị trường?",
    "prompt": "AI đưa ra hồ sơ khách hàng rất chi tiết dù chưa khảo sát.",
    "steps": [
      {
        "q": "Hồ sơ đó dựa vào bằng chứng nào?",
        "hints": [
          "Phân biệt giả định với dữ liệu.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Cần dữ liệu thật",
            "words": [
              "du lieu",
              "gia dinh",
              "nguon",
              "khao sat"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Nếu AI viết rất thuyết phục thì sao?"
      },
      {
        "q": "Bạn sẽ kiểm tra giả thuyết ra sao?",
        "hints": [
          "Nghĩ về phỏng vấn.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Khảo sát và phỏng vấn",
            "words": [
              "khao sat",
              "phong van",
              "mau",
              "kiem chung"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Mẫu có đại diện không?"
      },
      {
        "q": "AI phù hợp hỗ trợ công việc nào?",
        "hints": [
          "Nghĩ về việc tổng hợp.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Hỗ trợ phân tích có kiểm tra",
            "words": [
              "ho tro",
              "phan tich",
              "tong hop",
              "kiem tra"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Ai chịu trách nhiệm cuối cùng?"
      }
    ],
    "summary": [
      "Cần dữ liệu thật",
      "Khảo sát và phỏng vấn",
      "Hỗ trợ phân tích có kiểm tra"
    ]
  },
  {
    "id": "s3",
    "lesson": "l8",
    "title": "Quảng cáo có trách nhiệm",
    "prompt": "Một quảng cáo hứa hiệu quả tuyệt đối dù chưa có bằng chứng.",
    "steps": [
      {
        "q": "Khách hàng có thể hiểu thông điệp thế nào?",
        "hints": [
          "Xem xét kỳ vọng.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Nguy cơ gây hiểu nhầm",
            "words": [
              "hieu nham",
              "ky vong",
              "sai",
              "lua"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Nếu lời hứa giúp tăng đơn hàng thì sao?"
      },
      {
        "q": "Cần bằng chứng gì?",
        "hints": [
          "Kiểm tra nguồn.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Bằng chứng đáng tin",
            "words": [
              "bang chung",
              "nguon",
              "du lieu",
              "kiem chung"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Đánh giá do người bán tự viết có đủ không?"
      },
      {
        "q": "Sửa thông điệp thế nào?",
        "hints": [
          "Nêu điều kiện và giới hạn.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Truyền thông trung thực",
            "words": [
              "trung thuc",
              "gioi han",
              "dieu kien",
              "minh bach"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Làm sao duy trì niềm tin?"
      }
    ],
    "summary": [
      "Nguy cơ gây hiểu nhầm",
      "Bằng chứng đáng tin",
      "Truyền thông trung thực"
    ]
  },
  {
    "id": "s4",
    "lesson": "l2",
    "title": "Khảo sát ít người có đủ không?",
    "prompt": "Nhóm khảo sát 20 bạn cùng lớp và muốn suy rộng cho toàn trường.",
    "steps": [
      {
        "q": "Mẫu có đại diện không?",
        "hints": [
          "Xem xét cách chọn mẫu.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Sai lệch chọn mẫu",
            "words": [
              "mau",
              "dai dien",
              "sai lech",
              "thuan tien"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Sinh viên khoa khác có giống nhóm này không?"
      },
      {
        "q": "Cải thiện thu thập dữ liệu thế nào?",
        "hints": [
          "Đa dạng đối tượng.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Mở rộng và đa dạng mẫu",
            "words": [
              "mo rong",
              "da dang",
              "khoa",
              "ngau nhien"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Có cần sửa câu hỏi dẫn dắt không?"
      },
      {
        "q": "Báo cáo kết quả nên nói gì?",
        "hints": [
          "Nêu giới hạn.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Trình bày đúng phạm vi",
            "words": [
              "gioi han",
              "pham vi",
              "mau",
              "khong suy rong"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Khi nào mới đủ căn cứ suy rộng?"
      }
    ],
    "summary": [
      "Sai lệch chọn mẫu",
      "Mở rộng và đa dạng mẫu",
      "Trình bày đúng phạm vi"
    ]
  },
  {
    "id": "s5",
    "lesson": "l7",
    "title": "Nhiều lượt thích có phải thành công?",
    "prompt": "Một bài đăng có nhiều lượt thích nhưng ít người mua.",
    "steps": [
      {
        "q": "Mục tiêu ban đầu là gì?",
        "hints": [
          "Phân biệt nhận diện và doanh số.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Chọn KPI theo mục tiêu",
            "words": [
              "muc tieu",
              "kpi",
              "doanh so",
              "nhan dien"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Nếu mục tiêu chỉ là nhận diện thì sao?"
      },
      {
        "q": "Cần xem thêm số liệu nào?",
        "hints": [
          "Nghĩ đến hành trình mua.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Đo lượt nhấp và chuyển đổi",
            "words": [
              "chuyen doi",
              "luot nhap",
              "don hang",
              "doanh thu"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Có thể đo đơn hàng từ nguồn nào?"
      },
      {
        "q": "Cải thiện nội dung thế nào?",
        "hints": [
          "Xem đối tượng và lời kêu gọi.",
          "Liên hệ ví dụ thực tế và giải thích lý do."
        ],
        "keys": [
          {
            "idea": "Điều chỉnh nội dung và CTA",
            "words": [
              "cta",
              "noi dung",
              "doi tuong",
              "thu nghiem"
            ],
            "probe": "Bạn có thể giải thích rõ hơn và nêu một ví dụ không?"
          }
        ],
        "counter": "Bạn sẽ thử hai phiên bản ra sao?"
      }
    ],
    "summary": [
      "Chọn KPI theo mục tiêu",
      "Đo lượt nhấp và chuyển đổi",
      "Điều chỉnh nội dung và CTA"
    ]
  }
];
  const tutorSuggestions = [
  "Marketing khác bán hàng như thế nào?",
  "Phân biệt dữ liệu sơ cấp và thứ cấp.",
  "Cho ví dụ STP cho quán cà phê.",
  "Phân biệt 4P và 7P.",
  "Tính CTR, CPC và tỷ lệ chuyển đổi.",
  "Lập kế hoạch ôn Marketing trong 2 tuần."
];
  const tools = [
  {
    "id": "chatpdf",
    "name": "ChatPDF",
    "icon": "file-search",
    "color": "violet",
    "desc": "Hỗ trợ đọc báo cáo thị trường và tài liệu Marketing dạng PDF.",
    "features": [
      "Tóm tắt báo cáo",
      "Tìm định nghĩa",
      "Đối chiếu đoạn trích",
      "Ôn tập tài liệu"
    ],
    "steps": [
      "Tải tài liệu được phép sử dụng.",
      "Đặt câu hỏi cụ thể.",
      "Mở trang gốc để đối chiếu."
    ],
    "prompts": [
      "Tóm tắt báo cáo thị trường thành 5 ý và nêu trang.",
      "Tài liệu định nghĩa STP thế nào?",
      "Chỉ ra phương pháp chọn mẫu và hạn chế.",
      "Tạo 5 câu ôn tập dựa trên tài liệu."
    ]
  },
  {
    "id": "scispace",
    "name": "SciSpace",
    "icon": "microscope",
    "color": "cyan",
    "desc": "Tìm và đọc nghiên cứu về hành vi người tiêu dùng, thương hiệu và truyền thông.",
    "features": [
      "Tìm bài nghiên cứu",
      "Đọc phương pháp",
      "Giải thích thuật ngữ",
      "Đối chiếu nguồn"
    ],
    "steps": [
      "Tìm bằng từ khóa tiếng Anh.",
      "Đọc phương pháp và kết quả.",
      "Kiểm tra tác giả, năm và bản gốc."
    ],
    "prompts": [
      "Find studies on consumer purchase intention and social media marketing.",
      "Giải thích brand equity trong bài báo này.",
      "Nêu cỡ mẫu và phương pháp.",
      "Tóm tắt giới hạn của nghiên cứu."
    ]
  },
  {
    "id": "perplexity",
    "name": "Perplexity",
    "icon": "globe",
    "color": "emerald",
    "desc": "Tìm nguồn tham khảo cho nghiên cứu thị trường và xu hướng Marketing.",
    "features": [
      "Tìm nguồn",
      "So sánh báo cáo",
      "Tra cứu định nghĩa",
      "Kiểm chứng số liệu"
    ],
    "steps": [
      "Nêu ngành, thị trường và thời gian.",
      "Mở từng nguồn gốc.",
      "Ghi rõ số liệu, năm và phạm vi."
    ],
    "prompts": [
      "Tìm nguồn chính thức giải thích Marketing Mix.",
      "Tìm báo cáo công khai về ngành tôi chọn; nêu kỳ đo.",
      "Đối chiếu hai định nghĩa tỷ lệ chuyển đổi.",
      "Chỉ ra dữ liệu nào chưa được xác minh."
    ]
  },
  {
    "id": "chatgpt",
    "name": "ChatGPT",
    "icon": "sparkles",
    "color": "violet",
    "desc": "Hỗ trợ học Marketing, lập dàn ý chiến dịch và luyện phân tích tình huống.",
    "features": [
      "Giải thích STP, 4P, 7P",
      "Gợi ý nội dung",
      "Luyện trắc nghiệm",
      "Phản biện kế hoạch"
    ],
    "steps": [
      "Nêu mục tiêu, đối tượng và dữ liệu.",
      "Yêu cầu phân biệt giả định với dữ liệu thật.",
      "Kiểm chứng nguồn, bảo vệ dữ liệu cá nhân."
    ],
    "prompts": [
      "Giải thích STP bằng ví dụ quán nước gần trường.",
      "Góp ý kế hoạch Marketing theo SMART và KPI.",
      "Lập lịch nội dung 7 ngày với dữ liệu tôi cung cấp.",
      "Lập kế hoạch ôn Marketing 4 tuần có Pomodoro."
    ]
  },
  {
    "id": "trends",
    "name": "Google Trends",
    "icon": "globe",
    "color": "cyan",
    "desc": "Khảo sát mức độ quan tâm tìm kiếm theo thời gian và khu vực.",
    "features": [
      "So sánh từ khóa",
      "Khám phá xu hướng",
      "Phân tích theo khu vực"
    ],
    "steps": [
      "Mở Google Trends.",
      "Chọn từ khóa, Việt Nam và khoảng thời gian.",
      "Đọc chỉ số tương đối 0–100, không coi đó là lượng tìm kiếm tuyệt đối."
    ],
    "prompts": [
      "So sánh cà phê và trà sữa tại Việt Nam trong 12 tháng.",
      "Tìm xu hướng theo mùa."
    ]
  },
  {
    "id": "keywordplanner",
    "name": "Google Keyword Planner",
    "icon": "file-search",
    "color": "violet",
    "desc": "Nghiên cứu từ khóa cho quảng cáo tìm kiếm.",
    "features": [
      "Gợi ý từ khóa",
      "Ước tính lượt tìm kiếm",
      "Ước tính chi phí"
    ],
    "steps": [
      "Đọc hướng dẫn chính thức.",
      "Đăng nhập tài khoản Google Ads nếu cần.",
      "Chọn địa bàn và đánh giá dự báo; không cần chạy quảng cáo để làm bài lý thuyết."
    ],
    "prompts": [
      "Lập nhóm từ khóa cho quán cà phê.",
      "So sánh ý định tìm kiếm."
    ]
  },
  {
    "id": "analytics",
    "name": "Google Analytics 4 – Demo",
    "icon": "database",
    "color": "emerald",
    "desc": "Thực hành đọc báo cáo và phân tích chuyển đổi bằng tài khoản mẫu của Google.",
    "features": [
      "Đọc báo cáo",
      "Phân tích nguồn truy cập",
      "Xem chuyển đổi"
    ],
    "steps": [
      "Mở trang hướng dẫn demo.",
      "Đăng nhập Google và chọn tài khoản demo.",
      "Thực hành đọc báo cáo mà không thay đổi dữ liệu."
    ],
    "prompts": [
      "So sánh nguồn truy cập theo phiên.",
      "Nhận xét tỷ lệ chuyển đổi theo kênh."
    ]
  },
  {
    "id": "metalibrary",
    "name": "Meta Ad Library",
    "icon": "file-search",
    "color": "cyan",
    "desc": "Tra cứu quảng cáo công khai để tham khảo thông điệp và định dạng của đối thủ.",
    "features": [
      "Tìm quảng cáo theo thương hiệu",
      "Xem nội dung sáng tạo",
      "So sánh thông điệp"
    ],
    "steps": [
      "Chọn quốc gia và loại quảng cáo.",
      "Tìm tên thương hiệu.",
      "Ghi nhận nội dung; không suy diễn doanh thu từ quảng cáo."
    ],
    "prompts": [
      "So sánh CTA của hai thương hiệu.",
      "Phân tích đối tượng hướng đến dựa trên nội dung."
    ]
  },
  {
    "id": "skillshop",
    "name": "Google Skillshop",
    "icon": "graduation-cap",
    "color": "violet",
    "desc": "Khóa học chính thức về Google Ads và đo lường.",
    "features": [
      "Học quảng cáo",
      "Luyện kiến thức",
      "Tìm khóa chứng nhận"
    ],
    "steps": [
      "Mở Skillshop.",
      "Chọn chủ đề Google Ads.",
      "Học bài và luyện kiểm tra theo hướng dẫn."
    ],
    "prompts": [
      "Lập ghi chú về quảng cáo tìm kiếm.",
      "So sánh các mục tiêu chiến dịch."
    ]
  },
  {
    "id": "metablueprint",
    "name": "Meta Blueprint",
    "icon": "graduation-cap",
    "color": "cyan",
    "desc": "Học Marketing và quảng cáo trên Facebook, Instagram.",
    "features": [
      "Khóa học quảng cáo",
      "Quản lý chiến dịch",
      "Đo lường kết quả"
    ],
    "steps": [
      "Mở trang học chính thức.",
      "Chọn khóa phù hợp trình độ.",
      "Đọc yêu cầu tài khoản hoặc chứng nhận trước khi tham gia."
    ],
    "prompts": [
      "Lập sơ đồ mục tiêu chiến dịch.",
      "Tóm tắt cách đánh giá quảng cáo."
    ]
  },
  {
    "id": "hubspot",
    "name": "HubSpot Academy",
    "icon": "graduation-cap",
    "color": "emerald",
    "desc": "Khóa học Digital Marketing, nội dung, SEO và CRM.",
    "features": [
      "Học Digital Marketing",
      "Học Content Marketing",
      "Tìm khóa chứng nhận"
    ],
    "steps": [
      "Mở Academy.",
      "Tạo tài khoản nếu cần.",
      "Chọn khóa Digital Marketing hoặc Content Marketing."
    ],
    "prompts": [
      "Tóm tắt hành trình khách hàng.",
      "Xây dựng lịch nội dung một tuần."
    ]
  },
  {
    "id": "canva",
    "name": "Canva Marketing",
    "icon": "pen-line",
    "color": "violet",
    "desc": "Thiết kế slide, bài đăng, poster và tài liệu chiến dịch bằng mẫu có sẵn.",
    "features": [
      "Mẫu chiến dịch",
      "Mẫu slide",
      "Mẫu báo cáo"
    ],
    "steps": [
      "Chọn mẫu phù hợp mục tiêu.",
      "Chỉnh nội dung và nhận diện thương hiệu.",
      "Kiểm tra quyền sử dụng hình ảnh trước khi xuất."
    ],
    "prompts": [
      "Thiết kế poster khai trương.",
      "Lập slide trình bày chiến lược 4P."
    ]
  }
];
  const weeklyPlan = [
  {
    "week": 1,
    "lesson": "l1",
    "focus": "Tổng quan về Marketing",
    "tasks": [
      "Đọc bài 1",
      "Luyện 4 flashcard bài 1",
      "Làm trắc nghiệm chủ đề 1"
    ]
  },
  {
    "week": 2,
    "lesson": "l2",
    "focus": "Nghiên cứu thị trường",
    "tasks": [
      "Đọc bài 2",
      "Luyện 4 flashcard bài 2",
      "Làm trắc nghiệm chủ đề 2"
    ]
  },
  {
    "week": 3,
    "lesson": "l3",
    "focus": "Hành vi người tiêu dùng",
    "tasks": [
      "Đọc bài 3",
      "Luyện 4 flashcard bài 3",
      "Làm trắc nghiệm chủ đề 3"
    ]
  },
  {
    "week": 4,
    "lesson": "l4",
    "focus": "Chiến lược STP",
    "tasks": [
      "Đọc bài 4",
      "Luyện 4 flashcard bài 4",
      "Làm trắc nghiệm chủ đề 4"
    ]
  },
  {
    "week": 5,
    "lesson": "l5",
    "focus": "Marketing Mix – 4P và 7P",
    "tasks": [
      "Đọc bài 5",
      "Luyện 4 flashcard bài 5",
      "Làm trắc nghiệm chủ đề 5"
    ]
  },
  {
    "week": 6,
    "lesson": "l6",
    "focus": "Digital Marketing",
    "tasks": [
      "Đọc bài 6",
      "Luyện 4 flashcard bài 6",
      "Làm trắc nghiệm chủ đề 6"
    ]
  },
  {
    "week": 7,
    "lesson": "l7",
    "focus": "Content Marketing và thương hiệu",
    "tasks": [
      "Đọc bài 7",
      "Luyện 4 flashcard bài 7",
      "Làm trắc nghiệm chủ đề 7"
    ]
  },
  {
    "week": 8,
    "lesson": "l8",
    "focus": "Lập kế hoạch Marketing và ứng dụng AI",
    "tasks": [
      "Đọc bài 8",
      "Luyện 4 flashcard bài 8",
      "Làm trắc nghiệm chủ đề 8"
    ]
  },
  {
    "week": 9,
    "lesson": null,
    "focus": "Ôn tập tổng hợp",
    "tasks": [
      "Ôn flashcard chưa nhớ",
      "Làm một bài tự luận Marketing",
      "Làm bài kiểm tra tổng hợp"
    ]
  },
  {
    "week": 10,
    "lesson": null,
    "focus": "Kiểm tra và tự đánh giá",
    "tasks": [
      "Hoàn thiện kế hoạch Marketing",
      "Làm lại bài kiểm tra tổng hợp",
      "Xem tiến độ và gửi phản hồi"
    ]
  }
];
  const goals = [
  "Giải thích được khái niệm Marketing và giá trị khách hàng.",
  "Thực hiện nghiên cứu thị trường cơ bản và phân tích hành vi khách hàng.",
  "Vận dụng STP và Marketing Mix 4P, 7P vào tình huống.",
  "Lựa chọn kênh Digital Marketing, xây dựng nội dung và thương hiệu.",
  "Lập kế hoạch, theo dõi KPI và sử dụng AI có trách nhiệm."
];
  const tutorModes = [
    { id: 'explain', icon: 'lightbulb', title: 'Giải thích kiến thức', desc: 'Giải thích dễ hiểu kèm ví dụ đời thường.', placeholder: 'Ví dụ: STP là gì?', template: 'Bạn là gia sư môn Marketing. Hãy giải thích cho sinh viên mới học Marketing nội dung sau, dùng ngôn ngữ đơn giản và 1–2 ví dụ đời thường, sau đó hỏi tôi 2 câu để kiểm tra mức hiểu:\n\n{input}' },
    { id: 'summary', icon: 'file-text', title: 'Tóm tắt bài giảng', desc: 'Tóm tắt ý chính, thuật ngữ quan trọng.', placeholder: 'Dán nội dung bài giảng hoặc ghi tên bài', template: 'Bạn là trợ giảng môn Marketing. Hãy tóm tắt nội dung dưới đây thành: (1) 3–5 ý chính, (2) các thuật ngữ quan trọng kèm định nghĩa ngắn, (3) 2 câu hỏi tự kiểm tra. Chỉ dựa vào nội dung tôi cung cấp, đánh dấu rõ nếu bạn bổ sung kiến thức bên ngoài:\n\n{input}' },
    { id: 'exercise', icon: 'list-checks', title: 'Hướng dẫn giải bài tập', desc: 'Gợi ý từng bước, không giải hộ.', placeholder: 'Dán đề bài tập', template: 'Bạn là gia sư. Đừng đưa ngay đáp án. Hãy hướng dẫn tôi giải bài tập sau theo từng bước: hỏi tôi nghĩ gì ở mỗi bước, gợi ý khi tôi bí, và chỉ xác nhận đáp án khi tôi đã tự làm:\n\n{input}' },
    { id: 'quiz', icon: 'circle-help', title: 'Kiểm tra kiến thức', desc: 'Đặt câu hỏi kiểm tra theo chủ đề.', placeholder: 'Ví dụ: chương Marketing Mix', template: 'Hãy kiểm tra kiến thức của tôi về chủ đề dưới đây trong môn Marketing. Hỏi lần lượt từng câu (tổng 5 câu, từ dễ đến khó), chờ tôi trả lời rồi mới nhận xét và hỏi câu tiếp theo. Cuối cùng tổng kết điểm mạnh, điểm cần ôn:\n\n{input}' },
    { id: 'flashcard', icon: 'layers', title: 'Tạo Flashcard', desc: 'Tạo thẻ hỏi – đáp để ôn tập.', placeholder: 'Dán ghi chép hoặc ghi chủ đề', template: 'Từ nội dung dưới đây, hãy tạo 10 flashcard dạng bảng 3 cột: Mặt trước (câu hỏi ngắn) | Mặt sau (đáp án ngắn) | Giải thích (1 câu). Chỉ dùng thông tin trong nội dung tôi cung cấp:\n\n{input}' },
    { id: 'socratic', icon: 'messages-square', title: 'Luyện tập Socratic', desc: 'Hỏi gợi mở, không đưa đáp án ngay.', placeholder: 'Ví dụ: vì sao không nên chỉ dựa vào lượt thích?', template: 'Hãy dùng phương pháp Socratic để giúp tôi suy nghĩ về vấn đề dưới đây. Mỗi lượt chỉ đặt 1 câu hỏi gợi mở, yêu cầu tôi giải thích lý do, đặt câu hỏi phản biện khi lập luận của tôi chưa chặt, cho gợi ý khi tôi bí. Không đưa ra đáp án trực tiếp. Khi tôi nói "tổng kết", hãy tóm tắt những gì tôi đã tự rút ra:\n\n{input}' },
    { id: 'exam', icon: 'graduation-cap', title: 'Ôn tập trước kỳ thi', desc: 'Lập kế hoạch và đề ôn tập.', placeholder: 'Ví dụ: còn 7 ngày, yếu chương 3 và 5', template: 'Tôi chuẩn bị thi môn Marketing. Thông tin của tôi: {input}\n\nHãy (1) lập kế hoạch ôn tập theo ngày, có xen kẽ ôn lại (spaced repetition), (2) đề xuất dạng câu hỏi nên luyện, (3) nhắc tôi kiểm tra lại với đề cương chính thức của giảng viên.' },
    { id: 'prompt', icon: 'pen-line', title: 'Hướng dẫn viết Prompt', desc: 'Nhận góp ý cho prompt của bạn.', placeholder: 'Dán prompt bạn đã viết', template: 'Bạn là người hướng dẫn kỹ năng viết prompt cho Marketing. Hãy nhận xét prompt dưới đây theo 5 tiêu chí: vai trò, nhiệm vụ, bối cảnh, định dạng, ràng buộc. Chỉ ra điểm còn thiếu, giải thích vì sao, rồi gợi ý 1 phiên bản cải tiến:\n\n{input}' },
    { id: 'verify', icon: 'shield-check', title: 'Kiểm chứng thông tin Marketing', desc: 'Lập kế hoạch kiểm tra thông tin.', placeholder: 'Dán thông tin cần kiểm chứng', template: 'Tôi cần kiểm chứng thông tin sau (có thể do AI tạo ra). Hãy giúp tôi: (1) tách thành các khẳng định cụ thể, (2) với mỗi khẳng định, gợi ý loại nguồn đáng tin để đối chiếu và từ khóa tìm kiếm, (3) chỉ ra dấu hiệu có thể là ảo giác. Không tự kết luận đúng/sai khi chưa có nguồn:\n\n{input}' }
  ];
  return { lessons, flashcards, questions, essays, promptTasks, socratic, tutorModes, tutorSuggestions, tools, weeklyPlan, goals };
})();
