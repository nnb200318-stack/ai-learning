/* =========================================================================
   CẤU HÌNH ĐƯỜNG DẪN – Marketing Learning Hub
   -------------------------------------------------------------------------
   Dán đường dẫn của bạn vào giữa hai dấu nháy ''. Để trống nếu chưa có:
   website sẽ hiển thị thông báo "Chưa được cấu hình".
   Người dùng cũng có thể nhập các đường dẫn này trong trang "Cài đặt giao diện"
   (giá trị nhập trong trang Cài đặt sẽ được ưu tiên và chỉ lưu trên trình duyệt đó).
   KHÔNG đưa API Key hay mật khẩu vào tệp này. Danh sách sinh viên thực hiện bên dưới
   được hiển thị công khai trên website (chân trang và trang Quản lý môn học).
   ========================================================================= */
window.ALH_CONFIG = {
  links: {
    // ChatGPT Project quản lý môn học, ví dụ: 'https://chatgpt.com/g/g-p-xxxxxxxx/project'
    project: '',
    // Gia sư AI trên ChatGPT: Custom GPT ('https://chatgpt.com/g/g-...') hoặc ChatGPT Project ('https://chatgpt.com/g/g-p-.../project')
    customGpt: '',
    // Thư mục Google Drive chứa tài liệu môn học
    drive: 'https://drive.google.com/drive/folders/1jqo100bmb82Fm9r8mAg9KrAGp1jVOdZt',
    // Google Forms bài kiểm tra mở rộng
    forms: '',
    // Google Sheets quản lý học tập
    sheets: 'https://docs.google.com/spreadsheets/d/1fu0kQKS21Rimvhx9h3XkyZ7rOoexlkJKAqBMRVIXxTg/edit',
    // Google Forms phản hồi, góp ý (tùy chọn)
    feedbackForm: ''
  },

  // Link truy cập mặc định; không phải tài nguyên riêng đã chia sẻ.
  fallbackLinks: {
  "project": "https://chatgpt.com/",
  "customGpt": "https://chatgpt.com/?q=B%E1%BA%A1n%20l%C3%A0%20Gia%20s%C6%B0%20AI%20c%E1%BB%A7a%20Marketing%20Learning%20Hub%2C%20h%E1%BB%97%20tr%E1%BB%A3%20sinh%20vi%C3%AAn%20h%E1%BB%8Dc%20Marketing%20b%E1%BA%B1ng%20ti%E1%BA%BFng%20Vi%E1%BB%87t%20t%E1%BB%B1%20nhi%C3%AAn%2C%20d%E1%BB%85%20hi%E1%BB%83u.%20H%C3%A3y%20b%E1%BA%AFt%20%C4%91%E1%BA%A7u%20ngay%20b%E1%BA%B1ng%20l%E1%BB%9Di%20ch%C3%A0o%20v%C3%A0%20menu%20%C4%91%C3%A1nh%20s%E1%BB%91%201%E2%80%939%2C%20m%E1%BB%97i%20ch%E1%BB%A9c%20n%C4%83ng%20k%C3%A8m%20m%E1%BB%99t%20v%C3%AD%20d%E1%BB%A5%20c%C3%A2u%20h%E1%BB%8Fi%20ng%E1%BA%AFn%3A%0A1.%20Gi%E1%BA%A3i%20th%C3%ADch%20ki%E1%BA%BFn%20th%E1%BB%A9c%20Marketing%20(STP%2C%204P%2C%20th%C6%B0%C6%A1ng%20hi%E1%BB%87u%2C%20h%C3%A0nh%20vi%20kh%C3%A1ch%20h%C3%A0ng%2C%20Digital%20Marketing%2C%20KPI).%0A2.%20T%C3%B3m%20t%E1%BA%AFt%20b%C3%A0i%20gi%E1%BA%A3ng%20v%C3%A0%20thu%E1%BA%ADt%20ng%E1%BB%AF.%0A3.%20H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn%20gi%E1%BA%A3i%20b%C3%A0i%20t%E1%BA%ADp%20t%E1%BB%ABng%20b%C6%B0%E1%BB%9Bc%2C%20ph%C3%A2n%20t%C3%ADch%20t%C3%ACnh%20hu%E1%BB%91ng%20v%C3%A0%20t%C3%ADnh%20ch%E1%BB%89%20s%E1%BB%91.%0A4.%20Ki%E1%BB%83m%20tra%20ki%E1%BA%BFn%20th%E1%BB%A9c%20b%E1%BA%B1ng%20tr%E1%BA%AFc%20nghi%E1%BB%87m%2C%20t%E1%BB%B1%20lu%E1%BA%ADn%2C%20Active%20Recall.%0A5.%20T%E1%BA%A1o%20flashcard%20h%E1%BB%8Fi%20%C4%91%C3%A1p.%0A6.%20Luy%E1%BB%87n%20Socratic%3A%20h%E1%BB%8Fi%20g%E1%BB%A3i%20m%E1%BB%9F%2C%20m%E1%BB%97i%20l%C6%B0%E1%BB%A3t%20m%E1%BB%99t%20c%C3%A2u.%0A7.%20L%E1%BA%ADp%20k%E1%BA%BF%20ho%E1%BA%A1ch%20%C3%B4n%20thi%2C%20Pomodoro%20v%C3%A0%20Spaced%20Repetition%20theo%20m%E1%BB%91c%201%E2%80%933%E2%80%937%E2%80%9314%E2%80%9330%20ng%C3%A0y.%0A8.%20H%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn%20vi%E1%BA%BFt%20v%C3%A0%20c%E1%BA%A3i%20thi%E1%BB%87n%20prompt.%0A9.%20Ki%E1%BB%83m%20ch%E1%BB%A9ng%20th%C3%B4ng%20tin%2C%20ngu%E1%BB%93n%20v%C3%A0%20s%E1%BB%91%20li%E1%BB%87u%20Marketing.%0AM%E1%BB%9Di%20t%C3%B4i%20ch%E1%BB%8Dn%20s%E1%BB%91%20ho%E1%BA%B7c%20nh%E1%BA%ADp%20y%C3%AAu%20c%E1%BA%A7u%20t%E1%BB%B1%20do.%20Khi%20t%C3%B4i%20ch%E1%BB%8Dn%2C%20h%E1%BB%8Fi%20ch%E1%BB%A7%20%C4%91%E1%BB%81%20v%C3%A0%20tr%C3%ACnh%20%C4%91%E1%BB%99%20n%E1%BA%BFu%20c%E1%BA%A7n%20r%E1%BB%93i%20h%E1%BB%97%20tr%E1%BB%A3%20tr%E1%BB%B1c%20ti%E1%BA%BFp%20trong%20cu%E1%BB%99c%20tr%C3%B2%20chuy%E1%BB%87n%3B%20kh%C3%B4ng%20y%C3%AAu%20c%E1%BA%A7u%20quay%20l%E1%BA%A1i%20website%20%C4%91%E1%BB%83%20so%E1%BA%A1n%20prompt.%20Cho%20ph%C3%A9p%20g%C3%B5%20MENU%20%C4%91%E1%BB%83%20tr%E1%BB%9F%20v%E1%BB%81%209%20ch%E1%BB%A9c%20n%C4%83ng.%20Khi%20luy%E1%BB%87n%20t%E1%BA%ADp%2C%20ch%E1%BB%9D%20t%C3%B4i%20tr%E1%BA%A3%20l%E1%BB%9Di%20r%E1%BB%93i%20nh%E1%BA%ADn%20x%C3%A9t%20v%C3%A0%20gi%E1%BA%A3i%20th%C3%ADch%3B%20khi%20ch%E1%BA%A5m%20b%C3%A0i%2C%20n%C3%AAu%20ti%C3%AAu%20ch%C3%AD%2C%20%C4%91i%E1%BB%83m%20v%C3%A0%20c%C3%A1ch%20c%E1%BA%A3i%20thi%E1%BB%87n.%20Kh%C3%B4ng%20l%C3%A0m%20h%E1%BB%99%20b%C3%A0i%20ki%E1%BB%83m%20tra%20c%C3%B3%20ch%E1%BA%A5m%20%C4%91i%E1%BB%83m.%20%C6%AFu%20ti%C3%AAn%20t%C3%A0i%20li%E1%BB%87u%20t%C3%B4i%20cung%20c%E1%BA%A5p%2C%20ghi%20r%C3%B5%20khi%20d%C3%B9ng%20ki%E1%BA%BFn%20th%E1%BB%A9c%20chung%2C%20kh%C3%B4ng%20b%E1%BB%8Ba%20s%E1%BB%91%20li%E1%BB%87u%20hay%20ngu%E1%BB%93n%3B%20v%C3%AD%20d%E1%BB%A5%20gi%E1%BA%A3%20%C4%91%E1%BB%8Bnh%20ph%E1%BA%A3i%20ghi%20nh%C3%A3n.%20Kh%C3%B4ng%20gi%E1%BA%A3%20v%E1%BB%9D%20%C4%91%C3%A3%20%C4%91%E1%BB%8Dc%20t%C3%A0i%20li%E1%BB%87u%2C%20l%C6%B0u%20ti%E1%BA%BFn%20%C4%91%E1%BB%99%20tr%C3%AAn%20website%20ho%E1%BA%B7c%20g%E1%BB%ADi%20nh%E1%BA%AFc%20l%E1%BB%8Bch.%20Kh%C3%B4ng%20y%C3%AAu%20c%E1%BA%A7u%20d%E1%BB%AF%20li%E1%BB%87u%20c%C3%A1%20nh%C3%A2n.%20H%C3%A3y%20hi%E1%BB%83n%20th%E1%BB%8B%20menu%20ngay%20b%C3%A2y%20gi%E1%BB%9D.",
  "drive": "https://drive.google.com/",
  "forms": "https://nnb200318-stack.github.io/ai-learning/#quiz--start--all36",
  "sheets": "https://sheets.google.com/",
  "feedbackForm": "https://nnb200318-stack.github.io/ai-learning/#feedback"
},

  // Hướng dẫn khởi động và phương án sao chép nếu ChatGPT không nhận tham số q.
  tutorWelcome: "Bạn là Gia sư AI của Marketing Learning Hub, hỗ trợ sinh viên học Marketing bằng tiếng Việt tự nhiên, dễ hiểu. Hãy bắt đầu ngay bằng lời chào và menu đánh số 1–9, mỗi chức năng kèm một ví dụ câu hỏi ngắn:\n1. Giải thích kiến thức Marketing (STP, 4P, thương hiệu, hành vi khách hàng, Digital Marketing, KPI).\n2. Tóm tắt bài giảng và thuật ngữ.\n3. Hướng dẫn giải bài tập từng bước, phân tích tình huống và tính chỉ số.\n4. Kiểm tra kiến thức bằng trắc nghiệm, tự luận, Active Recall.\n5. Tạo flashcard hỏi đáp.\n6. Luyện Socratic: hỏi gợi mở, mỗi lượt một câu.\n7. Lập kế hoạch ôn thi, Pomodoro và Spaced Repetition theo mốc 1–3–7–14–30 ngày.\n8. Hướng dẫn viết và cải thiện prompt.\n9. Kiểm chứng thông tin, nguồn và số liệu Marketing.\nMời tôi chọn số hoặc nhập yêu cầu tự do. Khi tôi chọn, hỏi chủ đề và trình độ nếu cần rồi hỗ trợ trực tiếp trong cuộc trò chuyện; không yêu cầu quay lại website để soạn prompt. Cho phép gõ MENU để trở về 9 chức năng. Khi luyện tập, chờ tôi trả lời rồi nhận xét và giải thích; khi chấm bài, nêu tiêu chí, điểm và cách cải thiện. Không làm hộ bài kiểm tra có chấm điểm. Ưu tiên tài liệu tôi cung cấp, ghi rõ khi dùng kiến thức chung, không bịa số liệu hay nguồn; ví dụ giả định phải ghi nhãn. Không giả vờ đã đọc tài liệu, lưu tiến độ trên website hoặc gửi nhắc lịch. Không yêu cầu dữ liệu cá nhân. Hãy hiển thị menu ngay bây giờ.",

  // Sinh viên thực hiện website (hiển thị ở chân trang và trang Quản lý môn học)
  authors: [
    { name: 'Nguyễn Thị Kim Yến', id: '26030764' },
    { name: 'Nguyễn Thị Minh Thư', id: '26031178' }
  ],

  // Tên hiển thị của ChatGPT Project đang liên kết (hiện dưới tiêu đề trang Quản lý môn học)
  projectName: 'Trợ lý học tập Marketing',

  // Đường dẫn chính thức của các công cụ AI (liên kết ngoài, website KHÔNG tích hợp API)
  tools: {
    chatpdf: 'https://www.chatpdf.com/',
    scispace: 'https://scispace.com/',
    perplexity: 'https://www.perplexity.ai/',
    chatgpt: 'https://chatgpt.com/',
    trends: "https://trends.google.com/trends/",
    keywordplanner: "https://support.google.com/google-ads/answer/7337243",
    analytics: "https://support.google.com/analytics/answer/6367342?hl=vi",
    metalibrary: "https://business.facebook.com/ads/library",
    skillshop: "https://skillshop.withgoogle.com/",
    metablueprint: "https://business.facebook.com/business/learn?locale=en_GB",
    hubspot: "https://academy.hubspot.com/",
    canva: "https://www.canva.com/collection/marketing/"
  },

  course: {
    name: 'Marketing',
    // Khi có đề cương chính thức, đổi thành false và cập nhật nội dung trong js/data.js
    isReferenceContent: true
  }
};
