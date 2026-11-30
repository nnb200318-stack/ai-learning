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
  "customGpt": "https://chatgpt.com/?q=B%E1%BA%A1n%20l%C3%A0%20gia%20s%C6%B0%20Marketing%20cho%20sinh%20vi%C3%AAn.%20Gi%E1%BA%A3i%20th%C3%ADch%20theo%20v%C3%AD%20d%E1%BB%A5%20th%E1%BB%B1c%20t%E1%BA%BF%2C%20h%E1%BB%8Fi%20t%E1%BB%ABng%20c%C3%A2u%20%C4%91%E1%BB%83%20ki%E1%BB%83m%20tra%20hi%E1%BB%83u%20bi%E1%BA%BFt%2C%20kh%C3%B4ng%20b%E1%BB%8Ba%20ngu%E1%BB%93n.%20H%C3%A3y%20h%E1%BB%8Fi%20t%C3%B4i%20mu%E1%BB%91n%20h%E1%BB%8Dc%20ch%E1%BB%A7%20%C4%91%E1%BB%81%20n%C3%A0o%20trong%208%20b%C3%A0i%20Marketing%20Learning%20Hub.",
  "drive": "https://drive.google.com/",
  "forms": "https://nnb200318-stack.github.io/ai-learning/#quiz--start--all36",
  "sheets": "https://sheets.google.com/",
  "feedbackForm": "https://nnb200318-stack.github.io/ai-learning/#feedback"
},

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
