/* =========================================================================
   CẤU HÌNH ĐƯỜNG DẪN – AI Learning Hub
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
    project: 'https://chatgpt.com/g/g-p-6af6dae7df948191aae346ce8a47505f/project',
    // Gia sư AI trên ChatGPT: Custom GPT ('https://chatgpt.com/g/g-...') hoặc ChatGPT Project ('https://chatgpt.com/g/g-p-.../project')
    customGpt: 'https://chatgpt.com/g/g-p-6af6dae7df948191aae346ce8a47505f/project',
    // Thư mục Google Drive chứa tài liệu môn học
    drive: 'https://drive.google.com/drive/folders/1Q7JwX4-XOTnz_TBg6GmwVXygwzcvGFdC',
    // Google Forms bài kiểm tra mở rộng
    forms: 'https://docs.google.com/forms/d/e/1FAIpQLSc7jJfMk1MTqJXk5F0v6DdrSu_MMaInOMMxj1-SsxCx49UB6g/viewform',
    // Google Sheets quản lý học tập
    sheets: 'https://docs.google.com/spreadsheets/d/1lFQ-Q81sBT-N6qxSwVEDx0U8bPjSZLPY66__z9lBsks/edit',
    // Google Forms phản hồi, góp ý (tùy chọn)
    feedbackForm: 'https://docs.google.com/forms/d/e/1FAIpQLScVchpLDoXWyOhbtxD5Nzl4Dx34b1JxuKuK85-ZKW70x_Cpxw/viewform'
  },

  // Sinh viên thực hiện website (hiển thị ở chân trang và trang Quản lý môn học)
  authors: [
    { name: 'Nguyễn Thị Kim Yến', id: '26030764' },
    { name: 'Nguyễn Thị Minh Thư', id: '26031178' }
  ],

  // Tên hiển thị của ChatGPT Project đang liên kết (hiện dưới tiêu đề trang Quản lý môn học)
  projectName: 'Trợ lý Kế hoạch Học tập QTKS BTVT',

  // Đường dẫn chính thức của các công cụ AI (liên kết ngoài, website KHÔNG tích hợp API)
  tools: {
    chatpdf: 'https://www.chatpdf.com/',
    scispace: 'https://scispace.com/',
    perplexity: 'https://www.perplexity.ai/',
    chatgpt: 'https://chatgpt.com/'
  },

  course: {
    name: 'Công nghệ số, trí tuệ nhân tạo và ứng dụng',
    // Khi có đề cương chính thức, đổi thành false và cập nhật nội dung trong js/data.js
    isReferenceContent: true
  }
};
