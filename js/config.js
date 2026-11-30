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
    drive: '',
    // Google Forms bài kiểm tra mở rộng
    forms: '',
    // Google Sheets quản lý học tập
    sheets: '',
    // Google Forms phản hồi, góp ý (tùy chọn)
    feedbackForm: ''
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
