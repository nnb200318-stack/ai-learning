/* =========================================================================
   NỘI DUNG HỌC TẬP – AI Learning Hub
   -------------------------------------------------------------------------
   Đây là NỘI DUNG THAM KHẢO / MINH HỌA, không phải giáo trình chính thức của
   bất kỳ trường đại học nào. Khi có đề cương chính thức, hãy chỉnh sửa các
   mảng bên dưới (lessons, flashcards, questions, …) cho phù hợp.

   Tài liệu PDF / slide / video của từng bài: điền đường dẫn THẬT vào
   materials: { pdf: '', slide: '', video: '' }. Để trống nếu chưa có.
   ========================================================================= */
window.ALH_DATA = (function () {

  /* ----------------------------- BÀI HỌC ------------------------------ */
  const lessons = [
    {
      id: 'l1', chapter: 1, icon: 'monitor-smartphone', minutes: 60,
      title: 'Tổng quan về công nghệ số',
      desc: 'Công nghệ số là gì, gồm những thành phần nào và sinh viên cần những năng lực số nào.',
      sections: [
        { h: 'Công nghệ số là gì?', html: '<p>Công nghệ số là các công nghệ thu thập, lưu trữ, xử lý và truyền tải thông tin dưới dạng <strong>số</strong> – tức là chuỗi bit 0 và 1. Văn bản, hình ảnh, âm thanh hay video đều có thể chuyển thành dữ liệu số để máy tính xử lý.</p><p>Công nghệ số không chỉ là máy tính hay điện thoại, mà là cả một hệ sinh thái gồm <strong>phần cứng</strong>, <strong>phần mềm</strong>, <strong>mạng kết nối</strong> và <strong>dữ liệu</strong>.</p>' },
        { h: 'Các công nghệ nền tảng', html: '<ul><li><strong>Internet và mạng di động</strong> (4G, 5G): kết nối mọi thiết bị.</li><li><strong>Điện toán đám mây</strong>: thuê tài nguyên tính toán, lưu trữ qua mạng thay vì tự mua máy chủ.</li><li><strong>Internet vạn vật (IoT)</strong>: cảm biến, thiết bị thông minh tự thu thập dữ liệu.</li><li><strong>Dữ liệu lớn (Big Data)</strong>: khối dữ liệu rất lớn, đa dạng, sinh ra liên tục.</li><li><strong>Trí tuệ nhân tạo (AI)</strong>: hệ thống học từ dữ liệu để dự đoán, nhận dạng, tạo nội dung.</li><li><strong>Blockchain</strong>: sổ cái phân tán, khó sửa đổi, dùng cho xác thực và giao dịch.</li></ul>' },
        { h: 'Năng lực số của sinh viên', html: '<p>Khung năng lực số DigComp của Liên minh châu Âu chia năng lực số thành 5 nhóm, thường được dùng làm tham chiếu:</p><ol><li>Khai thác thông tin và dữ liệu.</li><li>Giao tiếp và hợp tác trong môi trường số.</li><li>Sáng tạo nội dung số.</li><li>An toàn trong môi trường số.</li><li>Giải quyết vấn đề.</li></ol><p>Trường của bạn có thể dùng khung năng lực riêng – hãy đối chiếu với đề cương môn học.</p>' }
      ],
      terms: [['Bit', 'Đơn vị thông tin nhỏ nhất, nhận giá trị 0 hoặc 1.'], ['Điện toán đám mây', 'Cung cấp tài nguyên máy tính (lưu trữ, xử lý) qua Internet theo nhu cầu.'], ['IoT', 'Mạng lưới thiết bị có cảm biến, tự kết nối và trao đổi dữ liệu.']],
      example: 'Một ứng dụng gọi xe kết hợp nhiều công nghệ số cùng lúc: GPS và mạng di động để định vị, điện toán đám mây để xử lý yêu cầu, dữ liệu lớn và AI để ước tính giá và thời gian đón.',
      verify: 'Khi đọc một định nghĩa "công nghệ số" trên mạng, hãy kiểm tra xem nguồn đó là của cơ quan, tổ chức giáo dục hay chỉ là bài quảng cáo.',
      questions: [
        { q: 'Vì sao mọi loại thông tin (chữ, ảnh, âm thanh) đều có thể xử lý bằng máy tính?', a: 'Vì chúng có thể được mã hóa thành dữ liệu số – chuỗi bit 0 và 1 – mà máy tính lưu trữ và tính toán được.' },
        { q: 'Kể tên ba công nghệ nền tảng của công nghệ số và cho một ví dụ ứng dụng.', a: 'Ví dụ: điện toán đám mây (Google Drive), IoT (đồng hồ thông minh đo nhịp tim), AI (gợi ý video trên mạng xã hội).' },
        { q: 'Năm nhóm năng lực số trong khung DigComp là gì?', a: 'Thông tin và dữ liệu; giao tiếp và hợp tác; sáng tạo nội dung số; an toàn; giải quyết vấn đề.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'Khung năng lực số DigComp – Trung tâm Nghiên cứu chung (JRC), Ủy ban châu Âu', url: 'https://joint-research-centre.ec.europa.eu/digcomp_en', lang: 'EN' }]
    },
    {
      id: 'l2', chapter: 2, icon: 'refresh-cw', minutes: 60,
      title: 'Chuyển đổi số',
      desc: 'Phân biệt số hóa, số hóa quy trình và chuyển đổi số; vai trò của con người trong chuyển đổi số.',
      sections: [
        { h: 'Ba cấp độ', html: '<ul><li><strong>Số hóa dữ liệu (digitization)</strong>: chuyển thông tin từ dạng vật lý sang dạng số. Ví dụ: scan hồ sơ giấy thành tệp PDF.</li><li><strong>Số hóa quy trình (digitalization)</strong>: dùng công nghệ số để làm một quy trình cũ nhanh hơn. Ví dụ: nộp đơn qua biểu mẫu trực tuyến thay vì nộp giấy.</li><li><strong>Chuyển đổi số (digital transformation)</strong>: thay đổi tổng thể cách tổ chức vận hành, cung cấp dịch vụ và tạo giá trị dựa trên công nghệ số và dữ liệu.</li></ul>' },
        { h: 'Chuyển đổi số ở Việt Nam', html: '<p>Chương trình Chuyển đổi số quốc gia được phê duyệt theo Quyết định 749/QĐ-TTg ngày 3/6/2020, xác định ba trụ cột: <strong>chính phủ số</strong>, <strong>kinh tế số</strong> và <strong>xã hội số</strong>. Hãy tra cứu văn bản gốc trên Cổng thông tin điện tử Chính phủ để nắm mục tiêu cụ thể và các cập nhật mới.</p>' },
        { h: 'Con người là yếu tố quyết định', html: '<p>Mua phần mềm mới chưa phải là chuyển đổi số. Nếu cách làm việc, kỹ năng và tư duy của con người không thay đổi, công nghệ chỉ "phủ lớp sơn số" lên quy trình cũ. Thách thức thường gặp: hạ tầng chưa đồng bộ, thiếu kỹ năng số, an ninh mạng và thói quen làm việc cũ.</p>' }
      ],
      terms: [['Digitization', 'Số hóa dữ liệu: chuyển thông tin vật lý thành dạng số.'], ['Digitalization', 'Số hóa quy trình: ứng dụng công nghệ số vào quy trình hiện có.'], ['Chính phủ số', 'Chính phủ vận hành và cung cấp dịch vụ công dựa trên dữ liệu và công nghệ số.']],
      example: 'Ngân hàng cho phép mở tài khoản bằng định danh điện tử (eKYC): khách hàng chụp căn cước và quay video khuôn mặt trên điện thoại, không cần đến quầy. Đây là thay đổi cả mô hình phục vụ, không chỉ thay giấy bằng tệp.',
      verify: 'Số liệu về chuyển đổi số (tỉ lệ dịch vụ công trực tuyến, quy mô kinh tế số…) thay đổi hằng năm. Luôn ghi rõ năm và nguồn khi trích dẫn.',
      questions: [
        { q: 'Scan toàn bộ sổ điểm giấy thành PDF là số hóa hay chuyển đổi số? Vì sao?', a: 'Là số hóa dữ liệu (digitization), vì chỉ đổi dạng lưu trữ, chưa thay đổi cách vận hành hay tạo giá trị mới.' },
        { q: 'Ba trụ cột của Chương trình Chuyển đổi số quốc gia là gì?', a: 'Chính phủ số, kinh tế số, xã hội số.' },
        { q: 'Vì sao nói con người là yếu tố quyết định trong chuyển đổi số?', a: 'Vì công nghệ chỉ tạo ra giá trị khi con người thay đổi cách làm, có kỹ năng sử dụng và chấp nhận quy trình mới.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'Quyết định 749/QĐ-TTg (03/06/2020) phê duyệt Chương trình Chuyển đổi số quốc gia – Hệ thống văn bản Chính phủ', url: 'https://vanban.chinhphu.vn/?pageid=27160&docid=200163', lang: 'VI' }]
    },
    {
      id: 'l3', chapter: 3, icon: 'brain-circuit', minutes: 75,
      title: 'Tổng quan về trí tuệ nhân tạo',
      desc: 'Khái niệm AI, các mốc phát triển chính, học máy, học sâu và các loại học máy.',
      sections: [
        { h: 'AI là gì?', html: '<p>Trí tuệ nhân tạo (Artificial Intelligence – AI) là lĩnh vực nghiên cứu và xây dựng các hệ thống máy tính có thể thực hiện những nhiệm vụ thường cần trí tuệ con người: nhận dạng hình ảnh, hiểu ngôn ngữ, dự đoán, ra quyết định hay tạo nội dung.</p><p>Các hệ thống AI hiện nay đều là <strong>AI hẹp</strong> – giỏi trong những nhiệm vụ cụ thể. <strong>AI tổng quát</strong> (AGI), có khả năng như con người ở mọi lĩnh vực, vẫn là mục tiêu nghiên cứu và chưa có định nghĩa, cách đánh giá thống nhất.</p>' },
        { h: 'Một số mốc phát triển', html: '<ul><li><strong>1950</strong>: Alan Turing đặt câu hỏi "Máy có thể suy nghĩ không?" và đề xuất phép thử Turing.</li><li><strong>1956</strong>: Hội thảo Dartmouth, thuật ngữ "Artificial Intelligence" chính thức ra đời.</li><li><strong>Thập niên 1970–1990</strong>: các giai đoạn "mùa đông AI" khi kỳ vọng vượt quá khả năng thực tế.</li><li><strong>2012</strong>: mạng học sâu AlexNet tạo bước nhảy trong nhận dạng ảnh.</li><li><strong>2017</strong>: kiến trúc Transformer ra đời – nền tảng của các mô hình ngôn ngữ lớn.</li><li><strong>2022</strong>: ChatGPT ra mắt, AI tạo sinh trở nên phổ biến với công chúng.</li></ul>' },
        { h: 'Học máy và học sâu', html: '<p><strong>Học máy (Machine Learning)</strong>: thay vì lập trình từng quy tắc, ta cho máy học quy luật từ dữ liệu.</p><ul><li><strong>Học có giám sát</strong>: dữ liệu có nhãn sẵn. Ví dụ: hàng nghìn email đã gắn nhãn "thư rác / không phải thư rác".</li><li><strong>Học không giám sát</strong>: dữ liệu không có nhãn, máy tự tìm nhóm. Ví dụ: phân nhóm khách hàng theo hành vi mua sắm.</li><li><strong>Học tăng cường</strong>: máy học qua thử – sai và phần thưởng. Ví dụ: AlphaGo học chơi cờ vây.</li></ul><p><strong>Học sâu (Deep Learning)</strong> là một nhánh của học máy, dùng mạng nơ-ron nhân tạo nhiều lớp, đặc biệt hiệu quả với ảnh, âm thanh và ngôn ngữ.</p>' }
      ],
      terms: [['Học máy', 'Phương pháp giúp máy tính học quy luật từ dữ liệu thay vì lập trình quy tắc cố định.'], ['Mạng nơ-ron', 'Mô hình tính toán gồm nhiều lớp "nơ-ron" kết nối, lấy cảm hứng từ não bộ.'], ['AI hẹp', 'AI chỉ giỏi một hoặc một nhóm nhiệm vụ cụ thể.']],
      example: 'Ứng dụng mở khóa điện thoại bằng khuôn mặt là AI hẹp dùng học sâu: mô hình được huấn luyện trên rất nhiều ảnh khuôn mặt để nhận ra đặc điểm của chủ máy.',
      verify: 'Các bài báo hay quảng cáo nói "AI đã có ý thức" hoặc "AI thông minh hơn con người" thường thiếu bằng chứng. Hãy tìm nghiên cứu gốc và ý kiến của chuyên gia độc lập.',
      questions: [
        { q: 'Học có giám sát khác học không giám sát ở điểm nào?', a: 'Học có giám sát dùng dữ liệu đã có nhãn đúng; học không giám sát dùng dữ liệu không nhãn và tự tìm cấu trúc, nhóm trong dữ liệu.' },
        { q: 'Vì sao các hệ thống AI hiện nay được gọi là AI hẹp?', a: 'Vì mỗi hệ thống chỉ giỏi trong phạm vi nhiệm vụ được huấn luyện, không có năng lực tổng quát ở mọi lĩnh vực như con người.' },
        { q: 'Học sâu có quan hệ thế nào với học máy?', a: 'Học sâu là một nhánh của học máy, dùng mạng nơ-ron nhiều lớp.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'Elements of AI – khóa học trực tuyến miễn phí (MinnaLearn & Đại học Helsinki)', url: 'https://www.elementsofai.com/', lang: 'EN' }]
    },
    {
      id: 'l4', chapter: 4, icon: 'database', minutes: 60,
      title: 'Dữ liệu số và xử lý thông tin',
      desc: 'Dữ liệu, thông tin, tri thức; các loại dữ liệu; quy trình xử lý và cách đánh giá nguồn tin.',
      sections: [
        { h: 'Dữ liệu – Thông tin – Tri thức', html: '<p><strong>Dữ liệu</strong> là các dữ kiện thô (ví dụ: "38,5"). <strong>Thông tin</strong> là dữ liệu đã có ngữ cảnh ("nhiệt độ cơ thể 38,5°C"). <strong>Tri thức</strong> là hiểu biết rút ra để hành động ("sốt, nên theo dõi và đi khám nếu kéo dài").</p>' },
        { h: 'Các loại dữ liệu và đơn vị đo', html: '<ul><li><strong>Có cấu trúc</strong>: bảng tính, cơ sở dữ liệu có cột – hàng rõ ràng.</li><li><strong>Bán cấu trúc</strong>: JSON, XML, email (có trường tiêu đề nhưng nội dung tự do).</li><li><strong>Phi cấu trúc</strong>: văn bản tự do, ảnh, video, âm thanh.</li></ul><p>Đơn vị: 1 byte = 8 bit; KB, MB, GB, TB tăng dần theo bội số 1000 (hệ thập phân) hoặc 1024 (hệ nhị phân, ký hiệu KiB, MiB…).</p>' },
        { h: 'Quy trình xử lý và chất lượng dữ liệu', html: '<p>Thu thập → làm sạch → lưu trữ → phân tích → trực quan hóa → ra quyết định.</p><p>Nguyên tắc <em>"rác vào, rác ra"</em> (garbage in, garbage out): dữ liệu sai, thiếu hoặc thiên lệch sẽ cho kết quả phân tích – và mô hình AI – sai lệch. Dữ liệu lớn thường được mô tả bằng 5V: Volume (khối lượng), Velocity (tốc độ), Variety (đa dạng), Veracity (độ tin cậy), Value (giá trị).</p>' },
        { h: 'Đánh giá nguồn thông tin (CRAAP)', html: '<ul><li><strong>Currency</strong> – Thông tin còn mới không?</li><li><strong>Relevance</strong> – Có liên quan đến câu hỏi của bạn không?</li><li><strong>Authority</strong> – Tác giả, tổ chức có chuyên môn không?</li><li><strong>Accuracy</strong> – Có bằng chứng, trích dẫn kiểm tra được không?</li><li><strong>Purpose</strong> – Mục đích là thông tin, quảng cáo hay thuyết phục?</li></ul>' }
      ],
      terms: [['Dữ liệu phi cấu trúc', 'Dữ liệu không theo khuôn dạng bảng, như văn bản, ảnh, video.'], ['Làm sạch dữ liệu', 'Phát hiện và sửa dữ liệu trùng, thiếu, sai định dạng.'], ['5V', 'Năm đặc trưng của dữ liệu lớn: Volume, Velocity, Variety, Veracity, Value.']],
      example: 'Một khảo sát sinh viên có 30% phiếu bỏ trống câu thu nhập. Nếu bỏ qua bước làm sạch và tính trung bình luôn, kết luận về "thu nhập trung bình" sẽ thiếu tin cậy.',
      verify: 'Áp dụng CRAAP cho mỗi nguồn trước khi đưa vào bài tập. Một biểu đồ đẹp vẫn có thể dựa trên dữ liệu kém.',
      questions: [
        { q: 'Cho ví dụ phân biệt dữ liệu, thông tin và tri thức.', a: 'Dữ liệu: "7,5". Thông tin: "Điểm giữa kỳ môn AI là 7,5". Tri thức: "Mình cần ôn thêm chương 5 để đạt mục tiêu 8,5".' },
        { q: '"Garbage in, garbage out" nghĩa là gì?', a: 'Dữ liệu đầu vào kém chất lượng sẽ dẫn đến kết quả đầu ra kém chất lượng, dù công cụ xử lý tốt đến đâu.' },
        { q: 'Năm tiêu chí CRAAP gồm những gì?', a: 'Currency, Relevance, Authority, Accuracy, Purpose.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'Evaluating Information – Applying the CRAAP Test (PDF)', url: 'https://library.csuchico.edu/sites/default/files/craap-test.pdf', lang: 'EN' }]
    },
    {
      id: 'l5', chapter: 5, icon: 'sparkles', minutes: 75,
      title: 'AI tạo sinh',
      desc: 'AI tạo sinh và mô hình ngôn ngữ lớn hoạt động thế nào, làm được gì và giới hạn ở đâu.',
      sections: [
        { h: 'AI tạo sinh là gì?', html: '<p>AI tạo sinh (Generative AI) là các mô hình có thể <strong>tạo ra nội dung mới</strong> – văn bản, hình ảnh, âm thanh, video, mã nguồn – dựa trên các mẫu học được từ lượng dữ liệu rất lớn.</p>' },
        { h: 'Mô hình ngôn ngữ lớn (LLM)', html: '<p>LLM như các mô hình đứng sau ChatGPT, Gemini, Claude hay Copilot được huấn luyện để <strong>dự đoán phần văn bản tiếp theo</strong> (token) dựa trên ngữ cảnh. Phần lớn dựa trên kiến trúc Transformer. Sau đó, mô hình được tinh chỉnh thêm để làm theo chỉ dẫn và trả lời hữu ích, an toàn hơn.</p><p>Vì hoạt động bằng dự đoán theo xác suất, câu trả lời có thể <strong>nghe rất trôi chảy nhưng vẫn sai</strong>.</p>' },
        { h: 'Giới hạn cần biết', html: '<ul><li><strong>Ảo giác (hallucination)</strong>: bịa ra sự kiện, số liệu, trích dẫn hoặc tài liệu không tồn tại.</li><li><strong>Mốc kiến thức</strong>: mô hình có thể không biết thông tin mới sau thời điểm huấn luyện (trừ khi được kết nối tìm kiếm).</li><li><strong>Thiên lệch</strong>: phản ánh định kiến có trong dữ liệu huấn luyện.</li><li><strong>Thiếu bối cảnh riêng</strong>: không biết quy định riêng của lớp, trường bạn nếu bạn không cung cấp.</li></ul>' }
      ],
      terms: [['LLM', 'Large Language Model – mô hình ngôn ngữ lớn, dự đoán token tiếp theo.'], ['Token', 'Đơn vị văn bản mà mô hình xử lý, có thể là một từ, một phần từ hoặc dấu câu.'], ['Ảo giác', 'Hiện tượng AI tạo ra thông tin sai nhưng trình bày như thật.']],
      example: 'Bạn hỏi AI "Cho 5 tài liệu tham khảo về chuyển đổi số giáo dục". AI có thể trả về tên sách, tác giả, năm rất hợp lý – nhưng một số tài liệu có thể không tồn tại. Cần tra từng tài liệu trên thư viện hoặc Google Scholar.',
      verify: 'Với mọi trích dẫn AI đưa ra: tìm đúng tên tài liệu, mở bản gốc, kiểm tra đoạn được trích có thật sự nói như vậy.',
      questions: [
        { q: 'Vì sao LLM có thể trả lời sai một cách rất tự tin?', a: 'Vì mô hình tạo câu trả lời bằng cách dự đoán văn bản có xác suất cao, không tự kiểm chứng sự thật; câu trôi chảy không đồng nghĩa với đúng.' },
        { q: 'Ảo giác (hallucination) là gì? Cho một ví dụ.', a: 'Là khi AI tạo ra thông tin sai như thật, ví dụ bịa ra một bài báo khoa học với tên tác giả và năm xuất bản không tồn tại.' },
        { q: 'Kể hai loại nội dung AI tạo sinh có thể tạo ra.', a: 'Ví dụ: văn bản, hình ảnh, âm thanh, video, mã nguồn.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'AI Risk Management Framework – Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ (NIST), có hồ sơ riêng cho AI tạo sinh (NIST AI 600-1)', url: 'https://www.nist.gov/itl/ai-risk-management-framework', lang: 'EN' }]
    },
    {
      id: 'l6', chapter: 6, icon: 'pen-line', minutes: 60,
      title: 'Kỹ năng viết Prompt',
      desc: 'Cấu trúc một câu lệnh tốt, các kỹ thuật cơ bản và lỗi thường gặp khi viết prompt.',
      sections: [
        { h: 'Prompt là gì?', html: '<p>Prompt là chỉ dẫn bạn đưa cho công cụ AI. Chất lượng câu trả lời phụ thuộc nhiều vào việc prompt có <strong>rõ mục tiêu, đủ bối cảnh và cụ thể về đầu ra</strong> hay không.</p>' },
        { h: 'Cấu trúc 5 thành phần', html: '<ol><li><strong>Vai trò</strong>: "Bạn là gia sư môn Công nghệ số…"</li><li><strong>Nhiệm vụ</strong>: "Hãy giải thích khái niệm học có giám sát…"</li><li><strong>Bối cảnh</strong>: "…cho sinh viên năm nhất ngành Kinh tế, chưa học lập trình."</li><li><strong>Định dạng</strong>: "Trình bày trong 5 gạch đầu dòng, kèm 1 ví dụ đời thường."</li><li><strong>Ràng buộc</strong>: "Không quá 200 từ, không dùng công thức toán."</li></ol>' },
        { h: 'Kỹ thuật cơ bản', html: '<ul><li><strong>Zero-shot</strong>: yêu cầu trực tiếp, không kèm ví dụ.</li><li><strong>Few-shot</strong>: đưa 1–3 ví dụ mẫu để AI làm theo.</li><li><strong>Chia nhỏ nhiệm vụ</strong>: làm từng bước thay vì một yêu cầu khổng lồ.</li><li><strong>Yêu cầu trình bày lập luận</strong>: "Giải thích từng bước vì sao…"</li><li><strong>Lặp và tinh chỉnh</strong>: đọc kết quả, góp ý, yêu cầu sửa.</li></ul>' },
        { h: 'Lỗi thường gặp', html: '<ul><li>Quá mơ hồ: "Viết về AI".</li><li>Dồn quá nhiều yêu cầu trái ngược vào một câu.</li><li>Không nói rõ người đọc là ai.</li><li>Dán thông tin cá nhân, dữ liệu nhạy cảm vào prompt.</li><li>Chấp nhận ngay kết quả đầu tiên mà không kiểm tra.</li></ul>' }
      ],
      terms: [['Prompt', 'Câu lệnh, chỉ dẫn đầu vào cho công cụ AI.'], ['Few-shot', 'Kỹ thuật đưa vài ví dụ mẫu trong prompt.'], ['Tinh chỉnh lặp', 'Cải thiện kết quả qua nhiều lượt phản hồi.']],
      example: 'Prompt kém: "Tóm tắt bài này". Prompt tốt: "Bạn là trợ giảng. Hãy tóm tắt đoạn văn dưới đây cho sinh viên năm nhất, gồm 3 ý chính và 2 thuật ngữ quan trọng kèm định nghĩa, dưới 150 từ. Đoạn văn: …"',
      verify: 'Prompt tốt giúp câu trả lời tốt hơn nhưng không làm câu trả lời luôn đúng. Vẫn cần kiểm chứng.',
      questions: [
        { q: 'Năm thành phần của một prompt đầy đủ là gì?', a: 'Vai trò, nhiệm vụ, bối cảnh, định dạng, ràng buộc.' },
        { q: 'Few-shot khác zero-shot ở điểm nào?', a: 'Few-shot kèm vài ví dụ mẫu trong prompt; zero-shot chỉ đưa yêu cầu, không có ví dụ.' },
        { q: 'Viết lại prompt "Giải thích AI" cho tốt hơn.', a: 'Ví dụ: "Bạn là gia sư. Hãy giải thích AI là gì cho sinh viên năm nhất ngành Luật, dùng 2 ví dụ đời thường, tối đa 150 từ, kết thúc bằng 1 câu hỏi kiểm tra."' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'Prompt engineering – hướng dẫn chính thức của OpenAI', url: 'https://developers.openai.com/api/docs/guides/prompt-engineering', lang: 'EN' }]
    },
    {
      id: 'l7', chapter: 7, icon: 'briefcase', minutes: 60,
      title: 'Ứng dụng AI trong học tập và công việc',
      desc: 'Dùng AI như một trợ lý học tập có trách nhiệm và các ứng dụng phổ biến trong công việc.',
      sections: [
        { h: 'Trong học tập', html: '<ul><li>Giải thích khái niệm khó bằng nhiều cách khác nhau.</li><li>Tạo câu hỏi ôn tập, flashcard từ ghi chép của chính bạn.</li><li>Tóm tắt tài liệu dài – rồi <strong>đối chiếu với bản gốc</strong>.</li><li>Lập kế hoạch học tập theo tuần.</li><li>Nhận góp ý về cách trình bày, ngữ pháp cho bài viết của mình.</li></ul>' },
        { h: 'Trong công việc', html: '<ul><li>Soạn thảo email, biên bản, báo cáo nháp.</li><li>Phân tích và trực quan hóa dữ liệu bảng tính.</li><li>Hỗ trợ lập trình, kiểm tra lỗi.</li><li>Chăm sóc khách hàng bằng chatbot.</li><li>Thiết kế hình ảnh, nội dung truyền thông.</li></ul>' },
        { h: 'Quy trình dùng AI có trách nhiệm', html: '<ol><li>Xác định rõ mục tiêu học tập của bạn.</li><li>Kiểm tra quy định của giảng viên và nhà trường về việc dùng AI.</li><li>Dùng AI để hỗ trợ, không để làm thay phần đánh giá năng lực của bạn.</li><li>Kiểm chứng mọi thông tin quan trọng.</li><li>Chỉnh sửa bằng hiểu biết của mình và ghi rõ việc sử dụng AI khi được yêu cầu.</li></ol>' }
      ],
      terms: [['Liêm chính học thuật', 'Trung thực trong học tập, nghiên cứu: không đạo văn, không gian lận, ghi nhận đúng nguồn.'], ['Trợ lý AI', 'Công cụ hỗ trợ con người, người dùng vẫn chịu trách nhiệm về kết quả cuối cùng.']],
      example: 'Thay vì nhờ AI viết hộ bài luận, bạn viết dàn ý trước, rồi hỏi AI: "Dàn ý này còn thiếu lập luận phản biện nào?" – bạn vẫn là người suy nghĩ và viết.',
      verify: 'Mỗi giảng viên có thể có quy định khác nhau về AI. Khi không chắc, hãy hỏi trực tiếp trước khi nộp bài.',
      questions: [
        { q: 'Nêu hai cách dùng AI hỗ trợ học tập mà không làm thay bạn.', a: 'Ví dụ: nhờ AI tạo câu hỏi kiểm tra từ ghi chép của mình; nhờ AI góp ý dàn ý do mình viết.' },
        { q: 'Vì sao phải kiểm tra quy định của giảng viên trước khi dùng AI cho bài tập?', a: 'Vì mỗi môn, mỗi bài có thể cho phép hoặc cấm dùng AI ở mức khác nhau; vi phạm có thể bị coi là thiếu liêm chính học thuật.' },
        { q: 'Ai chịu trách nhiệm về nội dung cuối cùng khi bạn dùng AI hỗ trợ?', a: 'Người dùng – tức là bạn.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: []
    },
    {
      id: 'l8', chapter: 8, icon: 'shield-check', minutes: 60,
      title: 'Đạo đức, bảo mật và an toàn khi sử dụng AI',
      desc: 'Thiên lệch, bản quyền, deepfake, bảo vệ dữ liệu cá nhân và cách kiểm chứng thông tin do AI tạo ra.',
      sections: [
        { h: 'Các vấn đề đạo đức', html: '<ul><li><strong>Thiên lệch và phân biệt đối xử</strong>: mô hình học từ dữ liệu lệch có thể đưa ra quyết định bất công.</li><li><strong>Minh bạch</strong>: người dùng có quyền biết khi nào họ tương tác với AI.</li><li><strong>Trách nhiệm</strong>: ai chịu trách nhiệm khi AI gây hại?</li><li><strong>Bản quyền</strong>: nội dung huấn luyện và nội dung AI tạo ra đặt ra nhiều câu hỏi pháp lý.</li><li><strong>Deepfake và tin giả</strong>: hình ảnh, giọng nói giả mạo ngày càng khó phân biệt.</li></ul>' },
        { h: 'Bảo mật và quyền riêng tư', html: '<ul><li>Không nhập mật khẩu, số căn cước, thông tin sức khỏe, dữ liệu của người khác vào chatbot công cộng.</li><li>Đọc chính sách dữ liệu: nội dung trò chuyện có thể được lưu hoặc dùng để cải thiện mô hình.</li><li>Việt Nam có quy định về bảo vệ dữ liệu cá nhân (ví dụ Nghị định 13/2023/NĐ-CP và Luật Bảo vệ dữ liệu cá nhân năm 2025). Hãy tra văn bản hiện hành trước khi trích dẫn.</li></ul>' },
        { h: 'Kiểm chứng thông tin do AI tạo ra (SIFT)', html: '<ol><li><strong>Stop</strong> – Dừng lại, đừng chia sẻ hay dùng ngay.</li><li><strong>Investigate the source</strong> – Tìm hiểu nguồn: ai nói, có chuyên môn không?</li><li><strong>Find better coverage</strong> – Tìm các nguồn đáng tin khác nói về cùng vấn đề.</li><li><strong>Trace claims</strong> – Truy về nguồn gốc của số liệu, trích dẫn, hình ảnh.</li></ol>' }
      ],
      terms: [['Deepfake', 'Nội dung hình ảnh, video, âm thanh giả mạo được tạo bằng AI.'], ['Thiên lệch thuật toán', 'Kết quả AI nghiêng về hoặc bất lợi cho một nhóm người do dữ liệu hay thiết kế.'], ['Dữ liệu cá nhân', 'Thông tin gắn với hoặc giúp xác định một người cụ thể.']],
      example: 'Bạn nhận cuộc gọi video từ "người thân" nhờ chuyển tiền gấp, hình và giọng rất giống. Đó có thể là deepfake. Hãy cúp máy và gọi lại bằng số điện thoại bạn đã biết.',
      verify: 'Không có công cụ phát hiện nội dung AI nào chính xác tuyệt đối. Kết hợp kiểm tra nguồn, bối cảnh và hỏi người có chuyên môn.',
      questions: [
        { q: 'Kể ba loại thông tin không nên nhập vào chatbot AI công cộng.', a: 'Ví dụ: mật khẩu, số căn cước công dân, hồ sơ sức khỏe, thông tin cá nhân của người khác, tài liệu nội bộ.' },
        { q: 'Bốn bước SIFT là gì?', a: 'Stop; Investigate the source; Find better coverage; Trace claims to the original.' },
        { q: 'Vì sao dữ liệu huấn luyện thiên lệch có thể gây bất công?', a: 'Vì mô hình học và tái tạo các mẫu trong dữ liệu; nếu dữ liệu phản ánh định kiến, quyết định của AI cũng mang định kiến đó.' }
      ],
      materials: { pdf: '', slide: '', video: '' },
      // Nguồn tham khảo bên ngoài (đã mở kiểm tra ngày 30/11/2026)
      refs: [{ label: 'Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân – Hệ thống văn bản Chính phủ', url: 'https://vanban.chinhphu.vn/?pageid=27160&docid=207759', lang: 'VI' }, { label: 'SIFT (The Four Moves) – Mike Caulfield', url: 'https://hapgood.us/2019/06/19/sift-the-four-moves/', lang: 'EN' }]
    }
  ];

  /* ---------------------------- FLASHCARD ----------------------------- */
  const flashcards = [
    { id: 'f1-1', lesson: 'l1', q: 'Đơn vị thông tin nhỏ nhất trong máy tính là gì?', a: 'Bit (0 hoặc 1).', explain: '8 bit tạo thành 1 byte. Mọi dữ liệu số đều là tổ hợp của các bit.' },
    { id: 'f1-2', lesson: 'l1', q: 'Điện toán đám mây là gì?', a: 'Cung cấp tài nguyên tính toán và lưu trữ qua Internet theo nhu cầu.', explain: 'Ví dụ: Google Drive, Microsoft OneDrive. Người dùng không cần tự quản lý máy chủ.' },
    { id: 'f1-3', lesson: 'l1', q: 'IoT là viết tắt của gì?', a: 'Internet of Things – Internet vạn vật.', explain: 'Các thiết bị có cảm biến (đồng hồ, camera, máy lạnh thông minh) tự thu thập và trao đổi dữ liệu.' },
    { id: 'f1-4', lesson: 'l1', q: 'Khung DigComp có bao nhiêu nhóm năng lực số?', a: '5 nhóm.', explain: 'Thông tin và dữ liệu; giao tiếp và hợp tác; sáng tạo nội dung số; an toàn; giải quyết vấn đề.' },
    { id: 'f2-1', lesson: 'l2', q: 'Digitization là gì?', a: 'Số hóa dữ liệu – chuyển thông tin từ dạng vật lý sang dạng số.', explain: 'Ví dụ: scan giấy tờ thành PDF. Đây là cấp độ đầu tiên, chưa phải chuyển đổi số.' },
    { id: 'f2-2', lesson: 'l2', q: 'Digitalization khác digitization thế nào?', a: 'Digitalization là số hóa quy trình – dùng công nghệ số để thực hiện quy trình.', explain: 'Ví dụ: đăng ký học phần trực tuyến thay vì điền phiếu giấy.' },
    { id: 'f2-3', lesson: 'l2', q: 'Ba trụ cột chuyển đổi số quốc gia ở Việt Nam?', a: 'Chính phủ số, kinh tế số, xã hội số.', explain: 'Theo Quyết định 749/QĐ-TTg ngày 3/6/2020.' },
    { id: 'f2-4', lesson: 'l2', q: 'Yếu tố quyết định thành công của chuyển đổi số?', a: 'Con người (nhận thức, kỹ năng, cách làm việc).', explain: 'Công nghệ chỉ là công cụ; thay đổi tư duy và quy trình mới tạo ra giá trị.' },
    { id: 'f3-1', lesson: 'l3', q: 'Thuật ngữ "Artificial Intelligence" ra đời ở sự kiện nào?', a: 'Hội thảo Dartmouth năm 1956.', explain: 'Trước đó, năm 1950, Alan Turing đã đặt câu hỏi "Máy có thể suy nghĩ không?".' },
    { id: 'f3-2', lesson: 'l3', q: 'Học có giám sát cần loại dữ liệu nào?', a: 'Dữ liệu đã được gắn nhãn đúng.', explain: 'Ví dụ: email đã gắn nhãn "thư rác" hoặc "không phải thư rác" để huấn luyện bộ lọc.' },
    { id: 'f3-3', lesson: 'l3', q: 'AlphaGo học chơi cờ vây chủ yếu nhờ loại học máy nào?', a: 'Học tăng cường (kết hợp học sâu).', explain: 'Học tăng cường: tác tử học qua thử – sai và nhận phần thưởng khi đạt mục tiêu.' },
    { id: 'f3-4', lesson: 'l3', q: 'Kiến trúc nào là nền tảng của các mô hình ngôn ngữ lớn hiện nay?', a: 'Transformer (công bố năm 2017).', explain: 'Transformer dùng cơ chế "attention" để xử lý quan hệ giữa các từ trong câu.' },
    { id: 'f4-1', lesson: 'l4', q: 'Dữ liệu khác thông tin ở điểm nào?', a: 'Thông tin là dữ liệu đã được đặt trong ngữ cảnh, có ý nghĩa.', explain: '"38,5" là dữ liệu; "nhiệt độ cơ thể 38,5°C" là thông tin.' },
    { id: 'f4-2', lesson: 'l4', q: 'Ảnh, video, văn bản tự do thuộc loại dữ liệu nào?', a: 'Dữ liệu phi cấu trúc.', explain: 'Không có khuôn dạng hàng – cột cố định như bảng tính.' },
    { id: 'f4-3', lesson: 'l4', q: '"Garbage in, garbage out" nghĩa là gì?', a: 'Dữ liệu đầu vào kém thì kết quả đầu ra cũng kém.', explain: 'Áp dụng cho cả phân tích dữ liệu lẫn huấn luyện mô hình AI.' },
    { id: 'f4-4', lesson: 'l4', q: 'Chữ "A" thứ hai trong CRAAP là gì?', a: 'Accuracy – độ chính xác.', explain: 'CRAAP: Currency, Relevance, Authority, Accuracy, Purpose.' },
    { id: 'f5-1', lesson: 'l5', q: 'LLM là viết tắt của gì?', a: 'Large Language Model – mô hình ngôn ngữ lớn.', explain: 'LLM được huấn luyện để dự đoán token tiếp theo dựa trên ngữ cảnh.' },
    { id: 'f5-2', lesson: 'l5', q: 'Ảo giác (hallucination) của AI là gì?', a: 'AI tạo ra thông tin sai nhưng trình bày như thật.', explain: 'Thường gặp với số liệu, trích dẫn, tên tài liệu, sự kiện ít phổ biến.' },
    { id: 'f5-3', lesson: 'l5', q: 'Token là gì?', a: 'Đơn vị văn bản mà mô hình xử lý (từ, phần của từ hoặc ký tự).', explain: 'Giới hạn độ dài đầu vào/đầu ra của mô hình thường tính bằng token.' },
    { id: 'f5-4', lesson: 'l5', q: 'Vì sao AI có thể không biết sự kiện mới xảy ra?', a: 'Vì kiến thức của mô hình dừng ở thời điểm dữ liệu huấn luyện (mốc kiến thức).', explain: 'Một số công cụ kết nối tìm kiếm web để bù đắp, nhưng vẫn cần kiểm tra nguồn.' },
    { id: 'f6-1', lesson: 'l6', q: 'Năm thành phần của một prompt đầy đủ?', a: 'Vai trò – Nhiệm vụ – Bối cảnh – Định dạng – Ràng buộc.', explain: 'Không phải prompt nào cũng cần đủ 5, nhưng càng rõ càng tốt.' },
    { id: 'f6-2', lesson: 'l6', q: 'Few-shot prompting là gì?', a: 'Đưa vài ví dụ mẫu trong prompt để AI làm theo.', explain: 'Hữu ích khi bạn muốn định dạng hoặc phong cách đầu ra cụ thể.' },
    { id: 'f6-3', lesson: 'l6', q: 'Vì sao nên chia nhỏ nhiệm vụ phức tạp khi làm việc với AI?', a: 'Để kiểm soát chất lượng từng bước và dễ phát hiện lỗi.', explain: 'Ví dụ: lập dàn ý → viết từng phần → rà soát, thay vì "viết cả bài luận".' },
    { id: 'f6-4', lesson: 'l6', q: 'Một lỗi bảo mật thường gặp khi viết prompt?', a: 'Dán thông tin cá nhân hoặc dữ liệu nhạy cảm vào prompt.', explain: 'Hãy ẩn danh hoặc thay bằng dữ liệu giả trước khi hỏi AI.' },
    { id: 'f7-1', lesson: 'l7', q: 'Liêm chính học thuật là gì?', a: 'Trung thực trong học tập, nghiên cứu: không đạo văn, không gian lận, ghi nhận đúng nguồn.', explain: 'Dùng AI trái quy định của giảng viên có thể vi phạm liêm chính học thuật.' },
    { id: 'f7-2', lesson: 'l7', q: 'Khi dùng AI tóm tắt tài liệu, bước bắt buộc tiếp theo là gì?', a: 'Đối chiếu bản tóm tắt với tài liệu gốc.', explain: 'Bản tóm tắt có thể bỏ sót ý quan trọng hoặc thêm ý không có trong tài liệu.' },
    { id: 'f7-3', lesson: 'l7', q: 'Ai chịu trách nhiệm về sản phẩm cuối khi có AI hỗ trợ?', a: 'Người sử dụng.', explain: 'AI là công cụ; bạn chịu trách nhiệm về tính chính xác và trung thực.' },
    { id: 'f7-4', lesson: 'l7', q: 'Một cách dùng AI hỗ trợ viết bài mà không làm thay?', a: 'Tự viết dàn ý/bản nháp rồi nhờ AI góp ý, chỉ ra lập luận còn thiếu.', explain: 'Bạn vẫn là người tư duy, AI đóng vai người phản biện.' },
    { id: 'f8-1', lesson: 'l8', q: 'Deepfake là gì?', a: 'Hình ảnh, video, âm thanh giả mạo được tạo bằng AI.', explain: 'Thường bị dùng để lừa đảo, tung tin giả hoặc bôi nhọ.' },
    { id: 'f8-2', lesson: 'l8', q: 'Bốn bước SIFT để kiểm chứng thông tin?', a: 'Stop – Investigate the source – Find better coverage – Trace claims.', explain: 'Phương pháp do Mike Caulfield đề xuất, dễ áp dụng khi đọc tin trên mạng.' },
    { id: 'f8-3', lesson: 'l8', q: 'Thiên lệch thuật toán xuất phát chủ yếu từ đâu?', a: 'Từ dữ liệu huấn luyện và cách thiết kế hệ thống.', explain: 'Ví dụ: dữ liệu tuyển dụng trong quá khứ thiên về một giới tính.' },
    { id: 'f8-4', lesson: 'l8', q: 'Nên làm gì trước khi dán tài liệu vào chatbot AI?', a: 'Xóa hoặc ẩn thông tin cá nhân, dữ liệu nhạy cảm; kiểm tra chính sách dữ liệu.', explain: 'Nội dung trò chuyện có thể được lưu trữ bởi nhà cung cấp dịch vụ.' }
  ];

  /* ------------------------- NGÂN HÀNG CÂU HỎI ------------------------ */
  // type: 'mcq' (nhiều lựa chọn), 'tf' (đúng/sai), group: 'topic' | 'case'
  const questions = [
    // Bài 1
    { id: 'q1-1', lesson: 'l1', type: 'mcq', q: '1 byte bằng bao nhiêu bit?', options: ['2 bit', '4 bit', '8 bit', '16 bit'], answer: 2, explain: '1 byte = 8 bit.' },
    { id: 'q1-2', lesson: 'l1', type: 'mcq', q: 'Dịch vụ nào là ví dụ của điện toán đám mây?', options: ['Ổ cứng gắn trong máy tính', 'Google Drive', 'Máy in laser', 'Bàn phím không dây'], answer: 1, explain: 'Google Drive cung cấp lưu trữ qua Internet theo nhu cầu.' },
    { id: 'q1-3', lesson: 'l1', type: 'mcq', q: 'Đồng hồ thông minh tự đo nhịp tim và gửi dữ liệu lên ứng dụng là ví dụ của:', options: ['IoT', 'Blockchain', 'Thực tế ảo', 'Mã nguồn mở'], answer: 0, explain: 'Thiết bị có cảm biến tự thu thập và truyền dữ liệu là đặc trưng của IoT.' },
    { id: 'q1-4', lesson: 'l1', type: 'tf', q: 'Công nghệ số chỉ bao gồm phần cứng như máy tính và điện thoại.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Công nghệ số gồm cả phần mềm, mạng kết nối và dữ liệu.' },
    // Bài 2
    { id: 'q2-1', lesson: 'l2', type: 'mcq', q: 'Scan toàn bộ hồ sơ giấy thành tệp PDF là:', options: ['Chuyển đổi số', 'Số hóa dữ liệu (digitization)', 'Trí tuệ nhân tạo', 'Kinh tế số'], answer: 1, explain: 'Chỉ đổi dạng lưu trữ từ giấy sang số là số hóa dữ liệu.' },
    { id: 'q2-2', lesson: 'l2', type: 'mcq', q: 'Ba trụ cột của Chương trình Chuyển đổi số quốc gia gồm:', options: ['Chính phủ số, kinh tế số, xã hội số', 'Phần cứng, phần mềm, mạng', 'AI, IoT, Big Data', 'Giáo dục, y tế, giao thông'], answer: 0, explain: 'Theo Quyết định 749/QĐ-TTg (2020).' },
    { id: 'q2-3', lesson: 'l2', type: 'mcq', q: 'Đâu là thách thức PHỔ BIẾN NHẤT về con người trong chuyển đổi số?', options: ['Thiếu máy in', 'Thói quen làm việc cũ và thiếu kỹ năng số', 'Quá nhiều dữ liệu sạch', 'Internet quá nhanh'], answer: 1, explain: 'Con người là yếu tố quyết định; thay đổi thói quen, kỹ năng là thách thức lớn.' },
    { id: 'q2-4', lesson: 'l2', type: 'tf', q: 'Chỉ cần mua phần mềm hiện đại là doanh nghiệp đã hoàn thành chuyển đổi số.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Chuyển đổi số đòi hỏi thay đổi quy trình, mô hình hoạt động và con người.' },
    // Bài 3
    { id: 'q3-1', lesson: 'l3', type: 'mcq', q: 'Thuật ngữ "Artificial Intelligence" chính thức ra đời năm nào?', options: ['1945', '1950', '1956', '2012'], answer: 2, explain: 'Hội thảo Dartmouth năm 1956.' },
    { id: 'q3-2', lesson: 'l3', type: 'mcq', q: 'Bộ lọc thư rác học từ hàng nghìn email đã gắn nhãn là ví dụ của:', options: ['Học có giám sát', 'Học không giám sát', 'Học tăng cường', 'Lập trình quy tắc thủ công'], answer: 0, explain: 'Dữ liệu có nhãn đúng → học có giám sát.' },
    { id: 'q3-3', lesson: 'l3', type: 'mcq', q: 'Phân nhóm khách hàng theo hành vi mua sắm khi KHÔNG có nhãn sẵn là:', options: ['Học có giám sát', 'Học không giám sát', 'Học tăng cường', 'Phép thử Turing'], answer: 1, explain: 'Máy tự tìm cấu trúc trong dữ liệu không nhãn.' },
    { id: 'q3-4', lesson: 'l3', type: 'tf', q: 'Học sâu (Deep Learning) là một nhánh của học máy.', options: ['Đúng', 'Sai'], answer: 0, explain: 'Đúng. Học sâu dùng mạng nơ-ron nhiều lớp và thuộc học máy.' },
    // Bài 4
    { id: 'q4-1', lesson: 'l4', type: 'mcq', q: '"Nhiệt độ cơ thể bệnh nhân là 38,5°C" là:', options: ['Dữ liệu thô', 'Thông tin', 'Tri thức', 'Siêu dữ liệu'], answer: 1, explain: 'Dữ liệu đã có ngữ cảnh, có ý nghĩa → thông tin.' },
    { id: 'q4-2', lesson: 'l4', type: 'mcq', q: 'Loại nào là dữ liệu phi cấu trúc?', options: ['Bảng điểm trong Excel', 'Cơ sở dữ liệu sinh viên', 'Video bài giảng', 'Bảng lương có cột rõ ràng'], answer: 2, explain: 'Video không có khuôn dạng hàng – cột.' },
    { id: 'q4-3', lesson: 'l4', type: 'mcq', q: 'Trong CRAAP, tiêu chí "Authority" kiểm tra điều gì?', options: ['Thông tin còn mới không', 'Tác giả/tổ chức có chuyên môn không', 'Có liên quan đến câu hỏi không', 'Độ dài bài viết'], answer: 1, explain: 'Authority: thẩm quyền, chuyên môn của nguồn.' },
    { id: 'q4-4', lesson: 'l4', type: 'tf', q: 'Dữ liệu càng nhiều thì kết quả phân tích chắc chắn càng chính xác.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Chất lượng và tính đại diện của dữ liệu quan trọng không kém số lượng.' },
    // Bài 5
    { id: 'q5-1', lesson: 'l5', type: 'mcq', q: 'Về cơ bản, mô hình ngôn ngữ lớn (LLM) được huấn luyện để:', options: ['Tra cứu cơ sở dữ liệu sự thật', 'Dự đoán phần văn bản tiếp theo', 'Sao chép nguyên văn Internet', 'Chạy chương trình máy tính'], answer: 1, explain: 'LLM dự đoán token tiếp theo dựa trên ngữ cảnh.' },
    { id: 'q5-2', lesson: 'l5', type: 'mcq', q: 'AI đưa ra một tài liệu tham khảo có tên, tác giả, năm nhưng không tồn tại. Đây là:', options: ['Thiên lệch', 'Ảo giác (hallucination)', 'Mã hóa', 'Học tăng cường'], answer: 1, explain: 'Bịa thông tin như thật là ảo giác.' },
    { id: 'q5-3', lesson: 'l5', type: 'mcq', q: 'Kiến trúc nền tảng của phần lớn LLM hiện nay là:', options: ['Transformer', 'Cây quyết định', 'Bảng tính', 'Blockchain'], answer: 0, explain: 'Transformer, công bố năm 2017.' },
    { id: 'q5-4', lesson: 'l5', type: 'tf', q: 'Câu trả lời của AI trôi chảy, tự tin thì có thể tin là đúng.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Độ trôi chảy không đảm bảo độ chính xác.' },
    // Bài 6
    { id: 'q6-1', lesson: 'l6', type: 'mcq', q: 'Prompt nào rõ ràng nhất?', options: ['Viết về AI.', 'Giải thích AI cho tôi.', 'Bạn là gia sư. Giải thích học có giám sát cho sinh viên năm nhất ngành Kinh tế, 5 gạch đầu dòng, 1 ví dụ, dưới 150 từ.', 'AI là gì vậy?'], answer: 2, explain: 'Có đủ vai trò, nhiệm vụ, bối cảnh, định dạng, ràng buộc.' },
    { id: 'q6-2', lesson: 'l6', type: 'mcq', q: 'Đưa 2 ví dụ mẫu vào prompt để AI làm theo gọi là:', options: ['Zero-shot', 'Few-shot', 'Fine-tuning', 'Hallucination'], answer: 1, explain: 'Few-shot prompting.' },
    { id: 'q6-3', lesson: 'l6', type: 'mcq', q: '"Không quá 200 từ, không dùng công thức" thuộc thành phần nào của prompt?', options: ['Vai trò', 'Bối cảnh', 'Ràng buộc', 'Nhiệm vụ'], answer: 2, explain: 'Giới hạn độ dài, phạm vi là ràng buộc.' },
    { id: 'q6-4', lesson: 'l6', type: 'tf', q: 'Prompt tốt đảm bảo câu trả lời của AI luôn đúng.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Prompt tốt cải thiện chất lượng nhưng vẫn cần kiểm chứng.' },
    // Bài 7
    { id: 'q7-1', lesson: 'l7', type: 'mcq', q: 'Cách dùng AI nào phù hợp nhất với liêm chính học thuật?', options: ['Nhờ AI viết toàn bộ bài luận rồi nộp', 'Nhờ AI tạo câu hỏi ôn tập từ ghi chép của mình', 'Dùng AI làm bài kiểm tra cấm dùng tài liệu', 'Chép câu trả lời của AI không ghi nguồn'], answer: 1, explain: 'AI hỗ trợ học, bạn vẫn tự học và tự làm.' },
    { id: 'q7-2', lesson: 'l7', type: 'mcq', q: 'Sau khi AI tóm tắt một chương giáo trình, bạn nên:', options: ['Học thuộc bản tóm tắt', 'Đối chiếu với giáo trình gốc', 'Xóa giáo trình', 'Chia sẻ ngay cho cả lớp'], answer: 1, explain: 'Tóm tắt có thể thiếu hoặc sai ý.' },
    { id: 'q7-3', lesson: 'l7', type: 'tf', q: 'Mọi môn học đều có cùng một quy định về việc sử dụng AI.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Quy định có thể khác nhau tùy giảng viên, môn học, bài tập.' },
    // Bài 8
    { id: 'q8-1', lesson: 'l8', type: 'mcq', q: 'Thông tin nào KHÔNG nên nhập vào chatbot AI công cộng?', options: ['Câu hỏi về khái niệm học máy', 'Mật khẩu email của bạn', 'Yêu cầu giải thích thuật ngữ', 'Đề cương ôn tập đã công khai'], answer: 1, explain: 'Mật khẩu là thông tin nhạy cảm tuyệt đối không chia sẻ.' },
    { id: 'q8-2', lesson: 'l8', type: 'mcq', q: 'Chữ "T" trong phương pháp SIFT nghĩa là:', options: ['Trust – tin tưởng', 'Trace claims – truy nguồn gốc thông tin', 'Type – gõ lại', 'Translate – dịch'], answer: 1, explain: 'Trace claims, quotes and media to the original context.' },
    { id: 'q8-3', lesson: 'l8', type: 'mcq', q: 'Một hệ thống AI tuyển dụng ưu tiên một giới tính vì học từ dữ liệu cũ. Đây là vấn đề:', options: ['Thiên lệch thuật toán', 'Ảo giác', 'Lỗi mạng', 'Bản quyền'], answer: 0, explain: 'Dữ liệu lệch dẫn đến quyết định bất công.' },
    { id: 'q8-4', lesson: 'l8', type: 'tf', q: 'Có công cụ phát hiện nội dung do AI tạo ra với độ chính xác tuyệt đối.', options: ['Đúng', 'Sai'], answer: 1, explain: 'Sai. Các công cụ phát hiện đều có thể nhầm.' },
    // Tình huống
    { id: 'c1', lesson: 'l5', type: 'mcq', group: 'case', q: 'Tình huống: Minh dùng AI viết phần tổng quan tài liệu. AI đưa ra 6 trích dẫn. Minh tra Google Scholar thì không thấy 2 trích dẫn. Minh nên làm gì?', options: ['Giữ nguyên vì AI thường đúng', 'Xóa 2 trích dẫn đó, kiểm tra cả 4 trích dẫn còn lại trong bản gốc', 'Tự sửa năm xuất bản cho hợp lý', 'Thay bằng trích dẫn khác do AI đề xuất mà không kiểm tra'], answer: 1, explain: 'Trích dẫn không tìm thấy có thể là ảo giác; các trích dẫn còn lại cũng phải được kiểm tra nội dung.' },
    { id: 'c2', lesson: 'l8', type: 'mcq', group: 'case', q: 'Tình huống: Lan muốn nhờ chatbot phân tích bảng điểm có họ tên, mã sinh viên của cả lớp. Cách làm an toàn nhất?', options: ['Dán nguyên bảng điểm', 'Xóa/ẩn danh họ tên và mã sinh viên trước, chỉ giữ dữ liệu cần phân tích', 'Gửi qua tin nhắn cho bạn bè nhờ hỏi hộ', 'Chụp ảnh màn hình rồi tải lên'], answer: 1, explain: 'Ẩn danh dữ liệu cá nhân trước khi dùng công cụ bên ngoài.' },
    { id: 'c3', lesson: 'l2', type: 'mcq', group: 'case', q: 'Tình huống: Một quán cà phê chuyển từ ghi sổ tay sang dùng app quản lý đơn, đồng thời dựa vào dữ liệu bán hàng để đổi thực đơn theo mùa. Phần "đổi thực đơn dựa vào dữ liệu" thể hiện:', options: ['Chỉ là số hóa dữ liệu', 'Bước tiến tới chuyển đổi số: ra quyết định dựa trên dữ liệu', 'Không liên quan đến công nghệ số', 'Thực tế ảo'], answer: 1, explain: 'Dùng dữ liệu để thay đổi cách kinh doanh là đặc trưng của chuyển đổi số.' },
    { id: 'c4', lesson: 'l6', type: 'mcq', group: 'case', q: 'Tình huống: Hùng hỏi AI "Viết bài thuyết trình" và nhận kết quả chung chung. Bước cải thiện hợp lý nhất?', options: ['Hỏi lại y hệt nhiều lần', 'Bổ sung chủ đề, người nghe, thời lượng, số slide và định dạng mong muốn', 'Chuyển sang công cụ khác và hỏi y hệt', 'Dùng luôn kết quả'], answer: 1, explain: 'Bổ sung bối cảnh, định dạng, ràng buộc giúp kết quả cụ thể hơn.' },
    { id: 'c5', lesson: 'l8', type: 'mcq', group: 'case', q: 'Tình huống: Bạn thấy video một chuyên gia nổi tiếng "khuyên" đầu tư vào một ứng dụng lạ, giọng nói hơi máy móc. Theo SIFT, bước đầu tiên là:', options: ['Chia sẻ ngay cho bạn bè', 'Dừng lại, không làm theo, rồi kiểm tra nguồn đăng video', 'Tải ứng dụng để thử', 'Bình luận hỏi người khác'], answer: 1, explain: 'Stop – dừng lại trước khi tin hoặc chia sẻ, sau đó điều tra nguồn.' }
  ];

  /* ------------------------------ TỰ LUẬN ----------------------------- */
  const essays = [
    {
      id: 'e1', lesson: 'l2', title: 'Chuyển đổi số trong trường đại học',
      q: 'Phân biệt số hóa dữ liệu, số hóa quy trình và chuyển đổi số. Lấy ví dụ cho mỗi cấp độ trong môi trường trường đại học của bạn.',
      rubric: ['Nêu đúng định nghĩa cả 3 cấp độ', 'Mỗi cấp độ có ví dụ cụ thể, đúng bản chất', 'Chỉ ra được vai trò của con người/quy trình trong chuyển đổi số', 'Trình bày mạch lạc, có kết luận'],
      reference: 'Số hóa dữ liệu: scan hồ sơ sinh viên giấy. Số hóa quy trình: đăng ký học phần trực tuyến thay phiếu giấy. Chuyển đổi số: trường dùng dữ liệu học tập để phát hiện sớm sinh viên có nguy cơ, cá nhân hóa hỗ trợ, thay đổi cách tổ chức đào tạo. Điểm then chốt: chuyển đổi số thay đổi cách vận hành và tạo giá trị mới, đòi hỏi con người thay đổi kỹ năng và tư duy.'
    },
    {
      id: 'e2', lesson: 'l5', title: 'Giới hạn của AI tạo sinh',
      q: 'Vì sao các mô hình ngôn ngữ lớn có thể tạo ra thông tin sai? Đề xuất quy trình 4 bước để sinh viên kiểm chứng câu trả lời của AI.',
      rubric: ['Giải thích được cơ chế dự đoán văn bản theo xác suất', 'Nêu được hiện tượng ảo giác, mốc kiến thức hoặc thiên lệch', 'Quy trình kiểm chứng có thứ tự rõ ràng, khả thi', 'Có ví dụ minh họa'],
      reference: 'LLM dự đoán token tiếp theo dựa trên xác suất, không tự kiểm chứng sự thật, nên có thể tạo câu trôi chảy nhưng sai (ảo giác); kiến thức có mốc thời gian; dữ liệu có thể thiên lệch. Quy trình gợi ý: (1) Dừng lại, xác định thông tin then chốt cần kiểm; (2) tìm nguồn gốc – tài liệu, trích dẫn có tồn tại không; (3) đối chiếu ít nhất 2 nguồn đáng tin độc lập; (4) hỏi giảng viên/chuyên gia khi còn mâu thuẫn và ghi chú nguồn đã kiểm.'
    },
    {
      id: 'e3', lesson: 'l8', title: 'Đạo đức khi dùng AI',
      q: 'Trình bày quan điểm của bạn: Sinh viên có nên dùng AI để viết bài tiểu luận không? Lập luận cần xét đến liêm chính học thuật, quy định của giảng viên và mục tiêu học tập.',
      rubric: ['Nêu rõ quan điểm', 'Có ít nhất 2 lập luận và bằng chứng/ví dụ', 'Xét đến lập luận phản biện', 'Đề xuất cách dùng AI có trách nhiệm'],
      reference: 'Không có một đáp án duy nhất. Bài tốt thường: phân biệt dùng AI để làm thay và dùng AI để hỗ trợ (góp ý dàn ý, giải thích khái niệm); nhấn mạnh tuân thủ quy định của giảng viên, ghi rõ việc dùng AI; chỉ ra rủi ro ảo giác, mất cơ hội rèn luyện kỹ năng; đề xuất quy trình: tự viết – AI góp ý – tự chỉnh – kiểm chứng.'
    }
  ];

  /* ------------------------ THỰC HÀNH VIẾT PROMPT --------------------- */
  const promptTasks = [
    { id: 'p1', title: 'Nhờ AI giải thích khái niệm', task: 'Viết prompt nhờ AI giải thích "học có giám sát" cho một bạn sinh viên ngành Luật chưa học lập trình.', sample: 'Bạn là gia sư môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. Hãy giải thích khái niệm "học có giám sát" cho sinh viên năm nhất ngành Luật, chưa học lập trình. Dùng 1 ví dụ đời thường, trình bày tối đa 5 gạch đầu dòng, không quá 150 từ, không dùng công thức toán. Cuối cùng, hỏi tôi 1 câu để kiểm tra mức hiểu.' },
    { id: 'p2', title: 'Tạo câu hỏi ôn tập', task: 'Viết prompt nhờ AI tạo 5 câu hỏi trắc nghiệm ôn tập chương "AI tạo sinh" từ ghi chép của bạn.', sample: 'Bạn là trợ giảng. Dựa CHỈ vào ghi chép dưới đây, hãy tạo 5 câu hỏi trắc nghiệm 4 lựa chọn về chương "AI tạo sinh" cho sinh viên năm nhất. Trình bày dạng bảng gồm: câu hỏi, 4 phương án, đáp án đúng, giải thích ngắn. Không thêm kiến thức ngoài ghi chép. Ghi chép: [dán ghi chép của bạn]' },
    { id: 'p3', title: 'Kiểm chứng thông tin', task: 'Viết prompt nhờ AI giúp bạn lên kế hoạch kiểm chứng một khẳng định đọc được trên mạng xã hội về AI.', sample: 'Tôi là sinh viên đang học môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. Tôi đọc được khẳng định: "[dán khẳng định]". Bạn đóng vai người hướng dẫn kiểm chứng thông tin. Hãy liệt kê: (1) các ý cần kiểm chứng, (2) loại nguồn đáng tin nên tìm, (3) từ khóa tìm kiếm gợi ý. Trình bày dạng danh sách đánh số. Không kết luận đúng/sai thay tôi.' }
  ];

  /* ---------------------------- SOCRATIC ------------------------------ */
  // keys: các ý then chốt – words là từ khóa (không dấu cũng được) để phát hiện ý đó trong câu trả lời.
  const socratic = [
    {
      id: 's1', lesson: 'l5', title: 'Kiểm chứng bài luận do AI viết',
      prompt: 'AI có thể tạo ra một bài tiểu luận rất thuyết phục. Vì sao sinh viên vẫn cần kiểm chứng thông tin trước khi sử dụng?',
      steps: [
        { q: 'Theo bạn, một bài viết "thuyết phục" có nhất thiết là một bài viết "đúng" không? Vì sao?',
          hints: ['Hãy nghĩ về những quảng cáo rất thuyết phục mà bạn từng gặp.', 'Thuyết phục liên quan đến cách trình bày; đúng liên quan đến điều gì?'],
          keys: [{ idea: 'Phân biệt cách trình bày và tính chính xác', words: ['trinh bay', 'van phong', 'troi chay', 'hinh thuc', 'cach viet', 'loi van'], probe: 'Điều gì làm một bài viết nghe hay? Điều đó có liên quan đến sự thật không?' },
                 { idea: 'Tính đúng cần bằng chứng', words: ['bang chung', 'su that', 'nguon', 'kiem chung', 'du lieu', 'chung minh'], probe: 'Bạn dựa vào đâu để biết một khẳng định là đúng?' }],
          counter: 'Nếu một bài viết có rất nhiều số liệu và trích dẫn, liệu như vậy đã đủ để tin chưa?' },
        { q: 'AI tạo ra văn bản như thế nào? Cơ chế đó có tự đảm bảo thông tin là chính xác không?',
          hints: ['Nhớ lại bài AI tạo sinh: LLM được huấn luyện để làm gì?', 'Mô hình chọn từ tiếp theo dựa trên điều gì – sự thật hay xác suất?'],
          keys: [{ idea: 'LLM dự đoán văn bản theo xác suất', words: ['du doan', 'xac suat', 'token', 'tu tiep theo', 'mau', 'thong ke'], probe: 'Khi AI viết, nó "chọn" từ tiếp theo dựa trên điều gì?' },
                 { idea: 'Có thể bịa thông tin (ảo giác)', words: ['ao giac', 'hallucination', 'bia', 'sai', 'khong ton tai', 'nham'], probe: 'Điều gì có thể xảy ra nếu dữ liệu huấn luyện không có thông tin bạn hỏi?' }],
          counter: 'Nếu AI có kết nối tìm kiếm web và kèm đường dẫn, bạn còn cần kiểm tra nữa không?' },
        { q: 'Nếu sinh viên nộp bài có thông tin sai do AI tạo, ai chịu trách nhiệm? Hậu quả có thể là gì?',
          hints: ['Ai là người ký tên và nộp bài?', 'Hãy nghĩ đến điểm số, uy tín và quy định liêm chính học thuật.'],
          keys: [{ idea: 'Người dùng chịu trách nhiệm', words: ['sinh vien', 'nguoi dung', 'ban than', 'nguoi nop', 'trach nhiem', 'minh'], probe: 'AI có thể chịu trách nhiệm trước giảng viên thay bạn không?' },
                 { idea: 'Hậu quả học thuật/uy tín', words: ['diem', 'liem chinh', 'uy tin', 'ky luat', 'dao van', 'hau qua', 'vi pham'], probe: 'Giảng viên sẽ đánh giá thế nào khi phát hiện trích dẫn không có thật?' }],
          counter: 'Có trường hợp nào dùng nguyên văn AI mà vẫn chấp nhận được không? Điều kiện là gì?' },
        { q: 'Vậy bạn sẽ kiểm chứng một bài viết do AI tạo ra theo những bước nào?',
          hints: ['Bắt đầu từ các khẳng định quan trọng nhất và các trích dẫn.', 'Nhớ lại phương pháp SIFT hoặc CRAAP.'],
          keys: [{ idea: 'Kiểm tra nguồn gốc, trích dẫn', words: ['nguon', 'trich dan', 'tai lieu goc', 'ban goc', 'tac gia', 'google scholar'], probe: 'Bạn sẽ làm gì với từng tài liệu tham khảo AI đưa ra?' },
                 { idea: 'Đối chiếu nhiều nguồn', words: ['doi chieu', 'so sanh', 'nhieu nguon', 'nguon khac', 'kiem tra cheo'], probe: 'Một nguồn duy nhất có đủ để xác nhận không?' },
                 { idea: 'Tự chỉnh sửa bằng hiểu biết của mình', words: ['tu viet', 'chinh sua', 'hieu', 'giang vien', 'chuyen gia', 'hoi'], probe: 'Sau khi kiểm chứng, bạn sẽ làm gì với bài viết?' }],
          counter: 'Nếu không đủ thời gian kiểm chứng toàn bộ, bạn ưu tiên kiểm tra phần nào trước? Vì sao?' }
      ],
      summary: ['Thuyết phục ≠ đúng: văn phong trôi chảy không chứng minh sự thật.', 'LLM tạo văn bản bằng dự đoán xác suất nên có thể "ảo giác" – bịa số liệu, trích dẫn.', 'Người nộp bài chịu trách nhiệm về nội dung, kể cả phần do AI hỗ trợ.', 'Quy trình kiểm chứng: xác định khẳng định quan trọng → truy nguồn gốc → đối chiếu nhiều nguồn → tự chỉnh sửa và ghi rõ việc dùng AI.']
    },
    {
      id: 's2', lesson: 'l8', title: 'AI tuyển dụng có công bằng không?',
      prompt: 'Một công ty dùng AI sàng lọc hồ sơ và nhận thấy hệ thống loại hồ sơ của nữ nhiều hơn nam dù năng lực tương đương. Lỗi nằm ở đâu?',
      steps: [
        { q: 'AI sàng lọc hồ sơ "học" cách đánh giá ứng viên từ đâu?',
          hints: ['Nhớ lại học có giám sát cần gì.', 'Dữ liệu huấn luyện có thể là hồ sơ đã tuyển trong quá khứ.'],
          keys: [{ idea: 'Học từ dữ liệu quá khứ', words: ['du lieu', 'qua khu', 'lich su', 'ho so cu', 'huan luyen'], probe: 'Dữ liệu dùng để dạy AI có thể lấy từ đâu trong công ty?' }],
          counter: 'Nếu dữ liệu là quyết định thật của con người, sao lại có vấn đề?' },
        { q: 'Nếu trước đây công ty tuyển chủ yếu là nam, điều gì có thể xảy ra với mô hình?',
          hints: ['Mô hình tái tạo các mẫu trong dữ liệu.', 'Mẫu "người được tuyển thường là nam" sẽ được học như thế nào?'],
          keys: [{ idea: 'Mô hình học lại định kiến', words: ['thien lech', 'dinh kien', 'bias', 'tai tao', 'lap lai', 'hoc theo'], probe: 'Mô hình có biết đâu là quy luật đúng và đâu là định kiến không?' }],
          counter: 'Nếu ta xóa cột "giới tính" khỏi dữ liệu, vấn đề đã được giải quyết chưa?' },
        { q: 'Vậy trách nhiệm thuộc về "AI" hay thuộc về con người? Cần làm gì để giảm thiên lệch?',
          hints: ['Ai chọn dữ liệu, ai quyết định dùng hệ thống?', 'Nghĩ về kiểm tra, đánh giá, giám sát của con người.'],
          keys: [{ idea: 'Con người chịu trách nhiệm', words: ['con nguoi', 'cong ty', 'nguoi thiet ke', 'trach nhiem', 'nguoi dung'], probe: 'AI có tự quyết định được dùng ở đâu không?' },
                 { idea: 'Biện pháp: kiểm tra dữ liệu, đánh giá, giám sát', words: ['kiem tra', 'danh gia', 'giam sat', 'can bang', 'minh bach', 'kiem toan'], probe: 'Trước khi dùng hệ thống, công ty có thể kiểm tra điều gì?' }],
          counter: 'Có nên để AI ra quyết định tuyển dụng cuối cùng không?' }
      ],
      summary: ['AI học từ dữ liệu quá khứ; dữ liệu mang định kiến thì mô hình tái tạo định kiến.', 'Xóa thuộc tính nhạy cảm chưa đủ – các biến khác có thể "đại diện" cho nó.', 'Con người chịu trách nhiệm: chọn dữ liệu, đánh giá công bằng, minh bạch và giữ quyết định cuối.']
    },
    {
      id: 's3', lesson: 'l8', title: 'Hỏi AI về hồ sơ sức khỏe',
      prompt: 'Bạn có nên dán toàn bộ kết quả xét nghiệm của người thân vào một chatbot AI miễn phí để hỏi ý nghĩa không?',
      steps: [
        { q: 'Kết quả xét nghiệm chứa những loại thông tin nào? Thông tin nào nhạy cảm?',
          hints: ['Nhìn lại một tờ kết quả: ngoài chỉ số còn có gì?', 'Họ tên, ngày sinh, mã bệnh nhân…'],
          keys: [{ idea: 'Thông tin định danh và sức khỏe là dữ liệu nhạy cảm', words: ['ho ten', 'ngay sinh', 'ca nhan', 'nhay cam', 'suc khoe', 'dinh danh', 'ma benh nhan'], probe: 'Thông tin nào trên tờ kết quả giúp người khác biết đó là ai?' }],
          counter: 'Nếu chỉ dán chỉ số mà không có tên, còn rủi ro gì không?' },
        { q: 'Điều gì xảy ra với dữ liệu bạn nhập vào chatbot? Bạn có kiểm soát được không?',
          hints: ['Nhớ lại phần chính sách dữ liệu của dịch vụ.', 'Dữ liệu có thể được lưu, dùng để cải thiện mô hình…'],
          keys: [{ idea: 'Dữ liệu có thể bị lưu/sử dụng', words: ['luu', 'chinh sach', 'cai thien', 'huan luyen', 'may chu', 'ro ri', 'kiem soat'], probe: 'Bạn đã đọc chính sách dữ liệu của dịch vụ đó chưa?' }],
          counter: 'Dịch vụ trả phí có chắc chắn an toàn hơn không?' },
        { q: 'Câu trả lời của AI về y tế có thể thay thế bác sĩ không? Vậy cách dùng an toàn là gì?',
          hints: ['AI có biết toàn bộ bệnh sử không?', 'Nghĩ đến việc ẩn danh và vai trò của bác sĩ.'],
          keys: [{ idea: 'Không thay thế chuyên gia', words: ['bac si', 'chuyen gia', 'chuyen mon', 'khong thay the', 'kham'], probe: 'Ai là người có đủ thông tin và trách nhiệm để kết luận về sức khỏe?' },
                 { idea: 'Ẩn danh, chỉ hỏi khái niệm chung', words: ['an danh', 'xoa', 'chung chung', 'khai niem', 'che', 'bo ten'], probe: 'Bạn có thể hỏi AI điều gì mà không cần dữ liệu cá nhân?' }],
          counter: 'Nếu AI trả lời "chỉ số bình thường", bạn có nên bỏ qua lịch hẹn khám không?' }
      ],
      summary: ['Thông tin sức khỏe và định danh là dữ liệu cá nhân nhạy cảm.', 'Dữ liệu nhập vào chatbot có thể được lưu trữ, xử lý ngoài tầm kiểm soát của bạn.', 'AI không thay thế bác sĩ; nếu dùng, hãy ẩn danh và chỉ hỏi kiến thức chung.']
    },
    {
      id: 's4', lesson: 'l2', title: 'Chuyển đổi số có phải chỉ là mua phần mềm?',
      prompt: 'Một trường học mua hệ thống quản lý học tập trực tuyến (LMS) đắt tiền, nhưng giảng viên vẫn gửi bài qua email và sinh viên vẫn nộp bản in. Trường đã chuyển đổi số chưa?',
      steps: [
        { q: 'Trường đã thay đổi điều gì, và điều gì vẫn giữ nguyên?',
          hints: ['So sánh công cụ và cách làm việc.', 'Quy trình dạy – nộp bài có khác trước không?'],
          keys: [{ idea: 'Công cụ đổi nhưng quy trình không đổi', words: ['quy trinh', 'cach lam', 'thoi quen', 'van nhu cu', 'khong doi', 'giu nguyen'], probe: 'Cách giảng viên và sinh viên làm việc hằng ngày đã khác chưa?' }],
          counter: 'Nếu bắt buộc mọi người dùng LMS, như vậy đã đủ là chuyển đổi số chưa?' },
        { q: 'Theo bạn, vì sao giảng viên và sinh viên chưa dùng hệ thống mới?',
          hints: ['Nghĩ về kỹ năng, hướng dẫn, lợi ích họ nhìn thấy.', 'Con người cần gì để thay đổi thói quen?'],
          keys: [{ idea: 'Thiếu kỹ năng/đào tạo', words: ['ky nang', 'dao tao', 'huong dan', 'tap huan', 'chua biet'], probe: 'Mọi người đã được hướng dẫn sử dụng chưa?' },
                 { idea: 'Chưa thấy lợi ích/thói quen', words: ['loi ich', 'thoi quen', 'ngai', 'kho dung', 'dong luc', 'tien'], probe: 'Hệ thống mới giúp họ tiết kiệm gì so với cách cũ?' }],
          counter: 'Có phải lỗi nằm hoàn toàn ở người dùng không?' },
        { q: 'Nếu bạn là người tư vấn, bạn đề xuất trường làm gì tiếp theo?',
          hints: ['Kết hợp con người, quy trình và công nghệ.', 'Dữ liệu từ LMS có thể giúp gì cho việc dạy học?'],
          keys: [{ idea: 'Đào tạo, thay đổi quy trình', words: ['dao tao', 'quy trinh', 'quy dinh', 'huong dan', 'ho tro'], probe: 'Quy trình nộp bài nên thay đổi thế nào?' },
                 { idea: 'Dùng dữ liệu để cải thiện', words: ['du lieu', 'phan tich', 'theo doi', 'danh gia', 'cai thien'], probe: 'LMS ghi lại dữ liệu gì có ích cho giảng viên?' }],
          counter: 'Làm sao đo được trường đã chuyển đổi số thành công?' }
      ],
      summary: ['Chuyển đổi số = công nghệ + quy trình + con người; thiếu một yếu tố sẽ không thành công.', 'Thay đổi thói quen cần đào tạo, hỗ trợ và lợi ích rõ ràng.', 'Giá trị thật đến khi dùng dữ liệu để thay đổi cách vận hành.']
    },
    {
      id: 's5', lesson: 'l7', title: 'AI làm được, mình có cần học nữa không?',
      prompt: 'Nếu AI có thể viết email, tóm tắt tài liệu và viết mã, sinh viên có còn cần rèn luyện các kỹ năng đó không?',
      steps: [
        { q: 'Để biết một bản tóm tắt do AI tạo là tốt hay chưa, bạn cần có năng lực gì?',
          hints: ['Bạn đánh giá điều gì khi đọc một bản tóm tắt?', 'Nếu không hiểu tài liệu gốc thì có đánh giá được không?'],
          keys: [{ idea: 'Cần hiểu biết để đánh giá', words: ['hieu', 'kien thuc', 'danh gia', 'nhan biet', 'kiem tra', 'phan biet'], probe: 'Người chưa từng đọc tài liệu gốc có phát hiện được lỗi không?' }],
          counter: 'Nếu AI ngày càng giỏi, kỹ năng đánh giá có còn cần nữa không?' },
        { q: 'Khi AI gặp lỗi hoặc không có mặt (mất mạng, bị cấm trong phòng thi), điều gì xảy ra?',
          hints: ['Nghĩ về sự phụ thuộc.', 'Kỹ năng nền tảng giúp bạn chủ động.'],
          keys: [{ idea: 'Rủi ro phụ thuộc', words: ['phu thuoc', 'khong co', 'mat mang', 'bi dong', 'loi'], probe: 'Bạn có tự làm được khi không có AI không?' }],
          counter: 'Máy tính bỏ túi không làm con người hết cần học toán. Ví dụ này có tương tự không?' },
        { q: 'Vậy vai trò phù hợp của AI trong việc học các kỹ năng này là gì?',
          hints: ['AI là người làm thay hay người hỗ trợ?', 'Nghĩ đến phản hồi, luyện tập, giải thích.'],
          keys: [{ idea: 'AI là trợ lý/người hỗ trợ', words: ['tro ly', 'ho tro', 'gop y', 'phan hoi', 'luyen tap', 'cong cu'], probe: 'AI có thể giúp bạn luyện kỹ năng viết như thế nào mà không viết thay?' }],
          counter: 'Ranh giới giữa "hỗ trợ" và "làm thay" nằm ở đâu?' }
      ],
      summary: ['Cần kỹ năng nền tảng để đánh giá, chỉnh sửa và chịu trách nhiệm cho kết quả của AI.', 'Phụ thuộc hoàn toàn vào AI khiến bạn bị động khi AI sai hoặc không được phép dùng.', 'Dùng AI như trợ lý: giải thích, góp ý, tạo bài luyện – còn tư duy là của bạn.']
    }
  ];

  /* --------------------------- GIA SƯ AI ------------------------------ */
  const tutorModes = [
    { id: 'explain', icon: 'lightbulb', title: 'Giải thích kiến thức', desc: 'Giải thích dễ hiểu kèm ví dụ đời thường.', placeholder: 'Ví dụ: học có giám sát là gì?', template: 'Bạn là gia sư môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. Hãy giải thích cho sinh viên không chuyên CNTT nội dung sau, dùng ngôn ngữ đơn giản và 1–2 ví dụ đời thường, sau đó hỏi tôi 2 câu để kiểm tra mức hiểu:\n\n{input}' },
    { id: 'summary', icon: 'file-text', title: 'Tóm tắt bài giảng', desc: 'Tóm tắt ý chính, thuật ngữ quan trọng.', placeholder: 'Dán nội dung bài giảng hoặc ghi tên bài', template: 'Bạn là trợ giảng môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. Hãy tóm tắt nội dung dưới đây thành: (1) 3–5 ý chính, (2) các thuật ngữ quan trọng kèm định nghĩa ngắn, (3) 2 câu hỏi tự kiểm tra. Chỉ dựa vào nội dung tôi cung cấp, đánh dấu rõ nếu bạn bổ sung kiến thức bên ngoài:\n\n{input}' },
    { id: 'exercise', icon: 'list-checks', title: 'Hướng dẫn giải bài tập', desc: 'Gợi ý từng bước, không giải hộ.', placeholder: 'Dán đề bài tập', template: 'Bạn là gia sư. Đừng đưa ngay đáp án. Hãy hướng dẫn tôi giải bài tập sau theo từng bước: hỏi tôi nghĩ gì ở mỗi bước, gợi ý khi tôi bí, và chỉ xác nhận đáp án khi tôi đã tự làm:\n\n{input}' },
    { id: 'quiz', icon: 'circle-help', title: 'Kiểm tra kiến thức', desc: 'Đặt câu hỏi kiểm tra theo chủ đề.', placeholder: 'Ví dụ: chương AI tạo sinh', template: 'Hãy kiểm tra kiến thức của tôi về chủ đề dưới đây trong môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. Hỏi lần lượt từng câu (tổng 5 câu, từ dễ đến khó), chờ tôi trả lời rồi mới nhận xét và hỏi câu tiếp theo. Cuối cùng tổng kết điểm mạnh, điểm cần ôn:\n\n{input}' },
    { id: 'flashcard', icon: 'layers', title: 'Tạo Flashcard', desc: 'Tạo thẻ hỏi – đáp để ôn tập.', placeholder: 'Dán ghi chép hoặc ghi chủ đề', template: 'Từ nội dung dưới đây, hãy tạo 10 flashcard dạng bảng 3 cột: Mặt trước (câu hỏi ngắn) | Mặt sau (đáp án ngắn) | Giải thích (1 câu). Chỉ dùng thông tin trong nội dung tôi cung cấp:\n\n{input}' },
    { id: 'socratic', icon: 'messages-square', title: 'Luyện tập Socratic', desc: 'Hỏi gợi mở, không đưa đáp án ngay.', placeholder: 'Ví dụ: vì sao cần kiểm chứng thông tin AI?', template: 'Hãy dùng phương pháp Socratic để giúp tôi suy nghĩ về vấn đề dưới đây. Mỗi lượt chỉ đặt 1 câu hỏi gợi mở, yêu cầu tôi giải thích lý do, đặt câu hỏi phản biện khi lập luận của tôi chưa chặt, cho gợi ý khi tôi bí. Không đưa ra đáp án trực tiếp. Khi tôi nói "tổng kết", hãy tóm tắt những gì tôi đã tự rút ra:\n\n{input}' },
    { id: 'exam', icon: 'graduation-cap', title: 'Ôn tập trước kỳ thi', desc: 'Lập kế hoạch và đề ôn tập.', placeholder: 'Ví dụ: còn 7 ngày, yếu chương 3 và 5', template: 'Tôi chuẩn bị thi môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. Thông tin của tôi: {input}\n\nHãy (1) lập kế hoạch ôn tập theo ngày, có xen kẽ ôn lại (spaced repetition), (2) đề xuất dạng câu hỏi nên luyện, (3) nhắc tôi kiểm tra lại với đề cương chính thức của giảng viên.' },
    { id: 'prompt', icon: 'pen-line', title: 'Hướng dẫn viết Prompt', desc: 'Nhận góp ý cho prompt của bạn.', placeholder: 'Dán prompt bạn đã viết', template: 'Bạn là người hướng dẫn kỹ năng viết prompt. Hãy nhận xét prompt dưới đây theo 5 tiêu chí: vai trò, nhiệm vụ, bối cảnh, định dạng, ràng buộc. Chỉ ra điểm còn thiếu, giải thích vì sao, rồi gợi ý 1 phiên bản cải tiến:\n\n{input}' },
    { id: 'verify', icon: 'shield-check', title: 'Kiểm chứng thông tin AI', desc: 'Lập kế hoạch kiểm tra thông tin.', placeholder: 'Dán thông tin cần kiểm chứng', template: 'Tôi cần kiểm chứng thông tin sau (có thể do AI tạo ra). Hãy giúp tôi: (1) tách thành các khẳng định cụ thể, (2) với mỗi khẳng định, gợi ý loại nguồn đáng tin để đối chiếu và từ khóa tìm kiếm, (3) chỉ ra dấu hiệu có thể là ảo giác. Không tự kết luận đúng/sai khi chưa có nguồn:\n\n{input}' }
  ];

  const tutorSuggestions = [
    'Học máy khác lập trình truyền thống ở điểm nào?',
    'Vì sao ChatGPT có thể bịa ra tài liệu tham khảo?',
    'Cho ví dụ phân biệt số hóa và chuyển đổi số.',
    'Prompt của tôi "Viết về AI" còn thiếu gì?',
    'Deepfake hoạt động thế nào và cách nhận biết?',
    'Lập kế hoạch ôn thi môn AI trong 2 tuần.'
  ];

  /* ---------------------------- CÔNG CỤ AI ---------------------------- */
  const tools = [
    {
      id: 'chatpdf', name: 'ChatPDF', icon: 'file-search', color: 'violet',
      desc: 'Trò chuyện với tài liệu PDF: hỏi đáp, tóm tắt và tìm đoạn văn liên quan trong tài liệu gốc.',
      features: ['Đọc và phân tích tài liệu PDF', 'Hỏi đáp nội dung giáo trình', 'Tóm tắt tài liệu', 'Kiểm tra thông tin trong tài liệu gốc'],
      steps: ['Mở ChatPDF và tải lên tệp PDF (chỉ tài liệu bạn được phép chia sẻ, không chứa dữ liệu cá nhân).', 'Đặt câu hỏi cụ thể về nội dung.', 'Yêu cầu chỉ rõ trang/đoạn trích dẫn, rồi mở đúng trang đó để đối chiếu.'],
      prompts: ['Tóm tắt chương này thành 5 ý chính và cho biết mỗi ý nằm ở trang nào.', 'Tài liệu định nghĩa "chuyển đổi số" như thế nào? Trích nguyên văn đoạn liên quan.', 'Liệt kê các thuật ngữ về trí tuệ nhân tạo xuất hiện trong tài liệu và giải thích ngắn theo đúng tài liệu.', 'Tạo 5 câu hỏi ôn tập chỉ dựa trên nội dung tài liệu này.']
    },
    {
      id: 'scispace', name: 'SciSpace', icon: 'microscope', color: 'cyan',
      desc: 'Tìm kiếm và đọc hiểu bài báo khoa học, giải thích thuật ngữ chuyên ngành.',
      features: ['Tìm kiếm tài liệu nghiên cứu', 'Giải thích thuật ngữ chuyên ngành', 'Hỗ trợ đọc hiểu bài báo khoa học', 'Hướng dẫn kiểm tra thông tin nguồn'],
      steps: ['Tìm kiếm theo câu hỏi nghiên cứu bằng tiếng Anh để có nhiều kết quả hơn.', 'Mở bài báo, dùng chức năng giải thích cho đoạn khó.', 'Kiểm tra tác giả, tạp chí, năm xuất bản và số lần trích dẫn trước khi dùng.'],
      prompts: ['Find peer-reviewed studies on the use of generative AI in university learning (2022–nay).', 'Giải thích thuật ngữ "algorithmic bias" trong bài báo này bằng tiếng Việt, kèm một ví dụ.', 'Tóm tắt phương pháp nghiên cứu và hạn chế của bài báo này trong 5 gạch đầu dòng.', 'Bài báo này có dữ liệu thực nghiệm không? Cỡ mẫu là bao nhiêu?']
    },
    {
      id: 'perplexity', name: 'Perplexity', icon: 'globe', color: 'emerald',
      desc: 'Công cụ tìm kiếm trả lời kèm nguồn tham khảo, hữu ích để đối chiếu và kiểm chứng.',
      features: ['Tìm kiếm thông tin có nguồn tham khảo', 'So sánh thông tin từ nhiều nguồn', 'Hỗ trợ nghiên cứu và kiểm chứng kiến thức'],
      steps: ['Đặt câu hỏi rõ ràng, nêu khoảng thời gian nếu cần thông tin mới.', 'Mở từng nguồn được trích, kiểm tra nội dung có khớp với câu trả lời không.', 'Ưu tiên nguồn chính thống: cơ quan nhà nước, tổ chức giáo dục, tạp chí khoa học.'],
      prompts: ['Quyết định 749/QĐ-TTg về Chương trình Chuyển đổi số quốc gia có những mục tiêu chính nào? Chỉ dùng nguồn chính phủ.', 'So sánh quy định về sử dụng AI tạo sinh trong học tập của một số trường đại học, kèm nguồn.', 'Khẳng định "AI tiêu thụ nhiều năng lượng" có cơ sở không? Đưa số liệu kèm nguồn và năm.', 'Tình hình lừa đảo bằng deepfake tại Việt Nam gần đây – chỉ dùng nguồn báo chí chính thống.']
    },
    {
      id: 'chatgpt', name: 'ChatGPT', icon: 'message-circle', color: 'slate',
      desc: 'Trợ lý trò chuyện đa năng: giải thích kiến thức, hướng dẫn học tập, luyện viết prompt, lập kế hoạch.',
      features: ['Giải thích kiến thức', 'Hướng dẫn học tập', 'Luyện tập viết Prompt', 'Hỗ trợ xây dựng kế hoạch cá nhân'],
      steps: ['Viết prompt theo 5 thành phần: vai trò, nhiệm vụ, bối cảnh, định dạng, ràng buộc.', 'Không nhập thông tin cá nhân, mật khẩu hay dữ liệu nhạy cảm.', 'Kiểm chứng thông tin quan trọng bằng Perplexity, SciSpace hoặc tài liệu gốc.'],
      prompts: ['Giải thích sự khác nhau giữa AI, học máy và học sâu bằng sơ đồ chữ và ví dụ đời thường.', 'Đóng vai người phản biện: đây là dàn ý tiểu luận về đạo đức AI của tôi, hãy chỉ ra lập luận còn yếu.', 'Chấm prompt sau theo 5 tiêu chí (vai trò, nhiệm vụ, bối cảnh, định dạng, ràng buộc) và đề xuất bản cải tiến: …', 'Lập kế hoạch học môn Công nghệ số, trí tuệ nhân tạo và ứng dụng trong 4 tuần, mỗi ngày 45 phút, có Pomodoro và ôn tập ngắt quãng.']
    }
  ];

  /* ------------------------ KẾ HOẠCH THEO TUẦN ------------------------ */
  const weeklyPlan = [
    { week: 1, lesson: 'l1', focus: 'Tổng quan về công nghệ số', tasks: ['Đọc bài 1', 'Luyện 4 flashcard bài 1', 'Làm trắc nghiệm chủ đề 1'] },
    { week: 2, lesson: 'l2', focus: 'Chuyển đổi số', tasks: ['Đọc bài 2', 'Socratic: Chuyển đổi số có phải chỉ là mua phần mềm?', 'Làm trắc nghiệm chủ đề 2'] },
    { week: 3, lesson: 'l3', focus: 'Tổng quan về trí tuệ nhân tạo', tasks: ['Đọc bài 3', 'Luyện flashcard bài 3', 'Làm trắc nghiệm chủ đề 3'] },
    { week: 4, lesson: 'l4', focus: 'Dữ liệu số và xử lý thông tin', tasks: ['Đọc bài 4', 'Áp dụng CRAAP cho 2 nguồn tin', 'Làm trắc nghiệm chủ đề 4'] },
    { week: 5, lesson: 'l5', focus: 'AI tạo sinh', tasks: ['Đọc bài 5', 'Socratic: Kiểm chứng bài luận do AI viết', 'Làm trắc nghiệm chủ đề 5'] },
    { week: 6, lesson: 'l6', focus: 'Kỹ năng viết Prompt', tasks: ['Đọc bài 6', 'Hoàn thành 3 bài thực hành viết Prompt', 'Làm trắc nghiệm chủ đề 6'] },
    { week: 7, lesson: 'l7', focus: 'Ứng dụng AI trong học tập và công việc', tasks: ['Đọc bài 7', 'Socratic: AI làm được, mình có cần học nữa không?', 'Làm trắc nghiệm chủ đề 7'] },
    { week: 8, lesson: 'l8', focus: 'Đạo đức, bảo mật và an toàn khi sử dụng AI', tasks: ['Đọc bài 8', 'Socratic: AI tuyển dụng có công bằng không?', 'Làm trắc nghiệm chủ đề 8'] },
    { week: 9, lesson: null, focus: 'Ôn tập tổng hợp', tasks: ['Ôn các thẻ "Chưa nhớ" và "Khó nhớ"', 'Viết 1 bài tự luận', 'Làm bài kiểm tra tổng hợp'] },
    { week: 10, lesson: null, focus: 'Kiểm tra và tự đánh giá', tasks: ['Làm lại bài kiểm tra tổng hợp', 'Xem trang Tiến độ để tìm nội dung cần cải thiện', 'Gửi phản hồi về website'] }
  ];

  const goals = [
    'Giải thích được các khái niệm cơ bản về công nghệ số, chuyển đổi số và trí tuệ nhân tạo.',
    'Phân biệt được các loại dữ liệu và đánh giá được độ tin cậy của nguồn thông tin.',
    'Hiểu nguyên lý chung, khả năng và giới hạn của AI tạo sinh.',
    'Viết được prompt rõ ràng, hiệu quả cho mục đích học tập.',
    'Sử dụng AI có trách nhiệm: bảo vệ dữ liệu cá nhân, tôn trọng liêm chính học thuật và kiểm chứng thông tin.'
  ];

  return { lessons, flashcards, questions, essays, promptTasks, socratic, tutorModes, tutorSuggestions, tools, weeklyPlan, goals };
})();
