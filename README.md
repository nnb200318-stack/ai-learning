# AI Learning Hub – Không gian học tập số và trí tuệ nhân tạo

Website học tập cho môn **Công nghệ số, trí tuệ nhân tạo và ứng dụng**, dành cho sinh viên đại học (kể cả sinh viên không chuyên CNTT).
Thông điệp: *Học chủ động – Tư duy sáng tạo – Làm chủ công nghệ.*

**Sinh viên thực hiện:** Nguyễn Thị Kim Yến – 26030764 · Nguyễn Thị Minh Thư – 26031178 (sửa danh sách trong `js/config.js`, mục `authors`).

Website là trang tĩnh (HTML + CSS + JavaScript thuần), **không cần máy chủ, không cần đăng nhập, không cần cài đặt**. Tiến độ học tập được lưu trong LocalStorage của trình duyệt.

---

## 1. Cấu trúc thư mục

```
index.html            Khung trang: sidebar, header, vùng nội dung
css/styles.css        Toàn bộ giao diện; biến màu ở đầu tệp
js/config.js          ĐƯỜNG DẪN cần cấu hình (ChatGPT Project, Custom GPT, Drive, Forms, Sheets)
js/data.js            NỘI DUNG học tập: bài học, flashcard, câu hỏi, tình huống Socratic, công cụ AI
js/store.js           Lưu/đọc dữ liệu học tập (LocalStorage), thuật toán Spaced Repetition
js/ui.js              Hàm dùng chung: thông báo, hộp thoại, định dạng ngày, thống kê
js/pages-learn.js     Tổng quan · Quản lý môn học · Thư viện · Chi tiết bài học
js/pages-study.js     Gia sư AI · Pomodoro · Active Recall · Spaced Repetition · Socratic
js/pages-assess.js    Bài tập & kiểm tra · Công cụ AI · Tiến độ · Phản hồi · Cài đặt
js/app.js             Điều hướng, menu, tìm kiếm, sáng/tối, đồng hồ Pomodoro toàn cục
DESIGN.md             Hệ thống thiết kế: màu, chữ, khoảng cách, thành phần
tools/tao-google-forms.gs   Apps Script tạo 2 Google Forms (bài kiểm tra + phản hồi)
tools/question-bank.json    Ngân hàng câu hỏi xuất từ js/data.js, script đọc tệp này trên Drive
```

Thư viện bên ngoài (tải từ CDN, phiên bản cố định): Lucide Icons 0.460.0, Chart.js 4.4.1, Google Fonts (Be Vietnam Pro, Inter).

## 2. Chạy website

**Cách 1 – mở trực tiếp:** nhấp đúp `index.html`. Mọi chức năng chạy được, trừ nút "Sao chép" có thể bị một số trình duyệt chặn khi mở bằng `file://` (website sẽ thử cách sao chép dự phòng).

**Cách 2 – máy chủ cục bộ (khuyến nghị):** trong thư mục dự án:

```powershell
python -m http.server 5173
```

Mở `http://localhost:5173`. Cần kết nối Internet để tải phông chữ, biểu tượng và thư viện biểu đồ.

## 3. Xuất bản website

Website là các tệp tĩnh, có thể đưa lên bất kỳ dịch vụ lưu trữ tĩnh nào:

- **GitHub Pages:** tạo kho GitHub, đẩy toàn bộ thư mục lên, vào *Settings → Pages*, chọn nhánh `main` / thư mục gốc.
- **Netlify / Cloudflare Pages / Vercel:** kéo thả thư mục dự án vào trang quản trị (không cần lệnh build).
- **Google Sites:** không chạy được JavaScript tùy biến của website này; có thể chèn đường dẫn tới bản đã xuất bản ở trên.

Trước khi công khai: điền `js/config.js` (mục 4) và làm theo danh sách *Kiểm tra quyền truy cập* trong trang **Cài đặt giao diện → Liên kết**.

## 4. Bổ sung đường dẫn ChatGPT Project và Custom GPT

Mở `js/config.js`, dán đường dẫn vào giữa hai dấu nháy:

```js
links: {
  project:   'https://chatgpt.com/g/g-p-.../project',   // ChatGPT Project quản lý môn học
  customGpt: 'https://chatgpt.com/g/g-...',             // Custom GPT gia sư AI
  drive:     'https://drive.google.com/drive/folders/...',
  forms:     'https://forms.gle/...',                   // Google Forms bài kiểm tra
  sheets:    'https://docs.google.com/spreadsheets/d/...',
  feedbackForm: ''                                      // Google Forms phản hồi (tùy chọn)
}
```

- Để trống thì website hiện thông báo **"Chưa được cấu hình"** thay vì liên kết hỏng.
- Sinh viên cũng có thể tự dán đường dẫn ở **Cài đặt giao diện → Liên kết sản phẩm bên ngoài** (chỉ lưu trên trình duyệt của người đó). Để cả lớp dùng chung, hãy điền vào `config.js`.
- Cách hoạt động của nút **"Trò chuyện với gia sư AI"**: website soạn câu lệnh theo chế độ học, **sao chép** câu lệnh và **mở Custom GPT ở thẻ mới**; sinh viên dán (Ctrl+V) và gửi. Website **không nhúng chatbot và không dùng API** – không có API Key nào trong mã nguồn.

## 5. Chỉnh sửa nội dung

Toàn bộ nội dung nằm trong `js/data.js`:

| Muốn sửa | Mảng trong `data.js` |
|---|---|
| Bài học (tên, mô tả, nội dung, thời lượng, câu hỏi ôn tập) | `lessons` |
| Tài liệu PDF / slide / video của bài | `lessons[i].materials` – chỉ điền **đường dẫn thật** |
| Flashcard Active Recall | `flashcards` (trường `lesson` trỏ tới id bài học) |
| Câu hỏi trắc nghiệm, đúng/sai, tình huống | `questions` (`answer` là số thứ tự đáp án đúng, bắt đầu từ 0) |
| Câu hỏi tự luận + tiêu chí + đáp án tham khảo | `essays` |
| Bài tập viết Prompt | `promptTasks` |
| Tình huống Socratic (câu hỏi, gợi ý, ý then chốt, câu phản biện) | `socratic` |
| Chế độ và câu lệnh mẫu của gia sư AI | `tutorModes`, `tutorSuggestions` |
| Công cụ AI và câu lệnh mẫu | `tools` |
| Kế hoạch 10 tuần, mục tiêu học tập | `weeklyPlan`, `goals` |

Khi đã có **đề cương chính thức**, cập nhật các mảng trên và đặt `isReferenceContent: false` trong `config.js` để ẩn nhãn "Nội dung tham khảo".

## 6. Chỉnh sửa màu sắc và kiểu chữ

Mở `css/styles.css`, phần **1. TOKENS**:

- `:root { ... }` – màu giao diện sáng; `[data-theme="dark"] { ... }` – giao diện tối.
- `--primary` (tím #7C3AED): nút chính · `--accent` (cyan #06B6D4): điểm nhấn · `--success`, `--danger`, `--warning`: trạng thái.
- `--grad-hero`: gradient banner. `--r-sm/md/lg`: bo góc 12/16/20px.
- Phông chữ: `--font-head` (Be Vietnam Pro), `--font-body` (Inter); đổi phông thì sửa cả thẻ `<link>` Google Fonts trong `index.html`.

Giữ độ tương phản chữ ≥ 4.5:1 – xem bảng vai trò màu trong `DESIGN.md` (ví dụ: không dùng cyan #06B6D4 làm màu chữ trên nền trắng).

## 7. Cách các phương pháp liên kết với nhau

```
Chọn bài học → Đọc bài / ChatPDF → Pomodoro → Hỏi gia sư AI → Socratic
→ Active Recall → (thẻ "Chưa nhớ"/"Khó nhớ" tự vào) Spaced Repetition
→ SciSpace / Perplexity để đối chiếu → Kiểm tra → Theo dõi Tiến độ
```

- Trang bài học có nút: *Học với Pomodoro*, *Luyện flashcard*, *Trắc nghiệm chủ đề*, *Hỏi gia sư AI*, *Tìm nguồn trên Perplexity*.
- Đánh dấu bài đã học → tự thêm mục ôn tập sau 1 ngày.
- Kết thúc phiên Pomodoro → gợi ý chuyển sang Active Recall cho đúng bài đang học.
- Active Recall: "Chưa nhớ" → ôn ngay hôm nay; "Khó nhớ" → ngày mai; "Đã nhớ"/"Nhớ tốt" đẩy lịch ôn xa hơn.
- Spaced Repetition: mốc 1 – 3 – 7 – 14 – 30 ngày; Quên → về mốc 1; Khó → giữ mốc; Nhớ → lên 1 mốc; Dễ → lên 2 mốc; qua mốc 30 ngày → "Đã thuộc".
- Kết quả kiểm tra: có nút thêm các câu sai vào lịch ôn.
- Sinh viên có thể dùng bất kỳ phương pháp nào độc lập.

## 8. Bảng kiểm thử chức năng

Kiểm thử ngày 30/11/2026 trên trình duyệt Chromium tích hợp, ở 3 kích thước: điện thoại 375×812, máy tính bảng 768×1024, máy tính 1280–1440px; giao diện sáng và tối.

| Chức năng | Kết quả | Ghi chú |
|---|---|---|
| Điều hướng 13 trang + trang 404 | ✅ Hoạt động | Mỗi trang có tiêu đề, không lỗi console |
| Sidebar thu gọn (máy tính) / menu trượt (điện thoại) | ✅ Hoạt động | Esc đóng menu; nội dung phía sau bị khóa khi mở menu |
| Tìm kiếm header (gõ có dấu hoặc không dấu, ↑ ↓ Enter, phím `/`) | ✅ Hoạt động | Tìm trang, bài học, flashcard, công cụ, tình huống |
| Chuyển sáng / tối, theo hệ thống | ✅ Hoạt động | Biểu đồ vẽ lại theo màu mới |
| Không tràn ngang ở 375px (14 trang) | ✅ Đã đo | `scrollWidth = clientWidth` trên mọi trang |
| Đánh dấu bài đã học → thêm lịch ôn | ✅ Hoạt động | |
| Pomodoro: bắt đầu, tạm dừng, tiếp tục, đặt lại, bỏ qua, đổi phiên | ✅ Hoạt động | Hoàn thành phiên → ghi thống kê, chuyển nghỉ, gợi ý Active Recall |
| Pomodoro chạy tiếp khi đổi trang / tải lại trang | ✅ Hoạt động | Hiện đồng hồ nhỏ ở header |
| Âm thanh báo hết phiên | ⚠️ Chưa kiểm thử bằng tai | Dùng Web Audio; có nút "Thử âm" để tự kiểm tra |
| Flashcard: lật thẻ, chuyển thẻ, xáo trộn, 4 mức, phím tắt | ✅ Hoạt động | Đáp án chỉ hiện sau khi lật thẻ |
| Active Recall → Spaced Repetition | ✅ Hoạt động | |
| Spaced Repetition: tạo, lịch tuần, đến hạn, quá hạn, hoàn thành, xóa | ✅ Hoạt động | Mức ghi nhớ quyết định ngày ôn kế tiếp |
| Socratic: trả lời từng bước, gợi ý, phản hồi, câu phản biện, tổng kết | ✅ Hoạt động | Phản hồi theo từ khóa, đã ghi rõ không phải AI |
| Trắc nghiệm: từng câu, đồng hồ, tiến độ, bảng câu, nộp, chấm, giải thích, làm lại | ✅ Hoạt động | Hết giờ tự nộp bài (đã kiểm tra logic, chưa chờ đủ 5 phút thực tế) |
| Tự luận (tự lưu nháp, tiêu chí, đáp án tham khảo) / Thực hành Prompt | ✅ Hoạt động | Không chấm tự động |
| Biểu đồ Tiến độ (đường, cột, vòng) theo dữ liệu thật | ✅ Hoạt động | Hiện trạng thái rỗng khi chưa có dữ liệu |
| Quản lý nhiệm vụ: thêm, lọc trạng thái, đánh dấu xong, xóa, chép từ kế hoạch tuần | ✅ Hoạt động | Bảng chuyển dạng thẻ trên điện thoại |
| Phản hồi: kiểm tra đủ 6 tiêu chí, lưu, xuất CSV | ✅ Hoạt động | Lưu cục bộ |
| Cài đặt: liên kết (chỉ chấp nhận https), xuất / nhập / xóa dữ liệu | ✅ Hoạt động | |
| Nút mở ChatGPT / Perplexity với câu lệnh điền sẵn (`?q=`) | ⚠️ Chưa kiểm thử với tài khoản thật | Nếu không tự điền, câu lệnh đã được sao chép sẵn để dán |
| Liên kết ChatPDF, SciSpace, Perplexity, ChatGPT | ⚠️ Chưa mở thử từ môi trường kiểm thử | Dùng trang chủ chính thức của từng công cụ |
| ChatGPT Project (nút "Mở Project" và nút gia sư AI) | ✅ Đã gắn link | Project "Trợ lý Kế hoạch Học tập QTKS BTVT"; chỉ chủ tài khoản mở được cho đến khi chia sẻ trong ChatGPT |
| Google Drive (thư mục môn học) và Google Sheets quản lý học tập | ✅ Đã tạo và gắn link | Đang ở chế độ riêng tư, cần đặt chia sẻ trước khi gửi sinh viên |
| Custom GPT gia sư AI | ⛔ Không có | Tài khoản chưa có Custom GPT; trang My GPTs của ChatGPT báo GPTs ngừng hoạt động từ 11/12 |
| Google Forms bài kiểm tra (36 câu, tự chấm) và phản hồi (6 tiêu chí 1–5) | ✅ Đã tạo và gắn link | Mở được khi không đăng nhập (kiểm tra 30/11/2026); câu trả lời ghi vào bảng Quản lý học tập |
| Nguồn tham khảo bên ngoài (7/8 bài) | ✅ Đã mở kiểm tra 30/11/2026 | Bài 7 chưa có nguồn: các trang UNESCO từ chối truy cập (lỗi 429/403) khi kiểm tra |
| Tương phản chữ (14 trang × sáng/tối) | ✅ Đã đo | Tất cả ≥ 4.5:1 sau khi chỉnh `--text-3` và nút xóa |
| Bàn phím: Tab đầu tiên vào link "Bỏ qua", link đưa tiêu điểm vào tiêu đề trang | ✅ Đã thử | |
| Quyền truy cập tài liệu | ⛔ Cần người dùng kiểm tra | Xem danh sách kiểm tra trong trang Cài đặt |
| Trình đọc màn hình (NVDA, VoiceOver) | ⚠️ Chưa kiểm thử | Đã có nhãn ARIA, skip link, focus rõ ràng |
| Safari / Firefox | ⚠️ Chưa kiểm thử | |

## 9. Những thành phần cần hoàn thiện thêm

1. **Chia sẻ** ChatGPT Project, thư mục Drive và Google Sheets đã gắn link (thư mục hiện chỉ chia sẻ với tài khoản HCMUTE dùng để chạy script tạo Forms). Cân nhắc một ChatGPT Project riêng cho môn này thay cho Project kế hoạch học tập chung.
2. **Đề cương chính thức** của môn học: thay nội dung tham khảo trong `js/data.js`, mở rộng ngân hàng câu hỏi và flashcard.
3. **Tài liệu PDF/slide/video thật** cho từng bài (`materials`), sau khi kiểm tra quyền chia sẻ; nguồn tham khảo cho bài 7 (`refs`).
10. **Ảnh xem trước khi chia sẻ:** sau khi xuất bản lên tên miền riêng, đổi `og:image` trong `index.html` thành địa chỉ đầy đủ của `og-image.png`.
4. **Gia sư AI nhúng trực tiếp** (nếu cần): phải có máy chủ trung gian giữ API Key, giới hạn lượt dùng và chính sách dữ liệu – không đặt API Key trong mã nguồn phía trình duyệt.
5. **Đồng bộ dữ liệu giữa thiết bị / tài khoản**: cần máy chủ và hệ thống đăng nhập thật; hiện tại dùng xuất/nhập tệp JSON.
6. **Gửi phản hồi về cho nhóm**: hiện lưu cục bộ + xuất CSV; nên cấu hình Google Forms phản hồi.
7. **Thông báo nhắc ôn tập** ngoài website (email, push): chưa triển khai.
8. Kiểm thử thêm trên Safari, Firefox, thiết bị thật và trình đọc màn hình.
9. Chạy offline hoàn toàn: tải Lucide, Chart.js và phông chữ về thư mục dự án thay vì dùng CDN.

## 10. Google Forms

Hai biểu mẫu được tạo bằng [tools/tao-google-forms.gs](tools/tao-google-forms.gs), chạy trong Apps Script của tài khoản HCMUTE:

- **Bài kiểm tra**: chế độ Quiz, 36 câu theo 8 chủ đề và phần tình huống, mỗi câu 1 điểm, hiện đáp án và giải thích sau khi nộp, không thu thập email.
- **Phản hồi và góp ý**: 6 tiêu chí thang 1–5 và 2 câu hỏi mở, không thu thập email.

Câu trả lời của cả hai biểu mẫu được ghi vào bảng *Quản lý học tập* (mỗi biểu mẫu một tab). Liên kết chỉnh sửa nằm ở tab *Liên kết Forms* của bảng đó.

Khi sửa câu hỏi trong `js/data.js`, xuất lại `tools/question-bank.json`, tải lên thay tệp `ngan-hang-cau-hoi-ai-learning-hub.json` trong thư mục Drive rồi chạy lại hàm `taoFormsAILearningHub` (sẽ tạo một cặp biểu mẫu mới; nhớ cập nhật link trong `js/config.js`).
