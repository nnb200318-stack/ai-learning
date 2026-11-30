# DESIGN.md — AI Learning Hub

Hướng thiết kế: **Dashboard học tập tối giản, bố cục Bento Grid, chữ dễ đọc trước, màu sắc chỉ dùng để chỉ hành động và trạng thái.**
Bảng màu do người đặt hàng chỉ định. Hướng này không dựa trên việc so sánh các website thực tế (công cụ UXKIN chưa được kết nối).

Mọi giá trị dưới đây nằm trong `css/styles.css` dưới dạng biến CSS (`:root` và `[data-theme="dark"]`). Trang chỉ dùng tên biến, không dùng mã màu trực tiếp.

## 1. Màu sắc

| Token | Sáng | Tối | Vai trò |
|---|---|---|---|
| `--nav-bg` | #0F172A | #0A101F | Sidebar (xanh đen ở cả hai chế độ) |
| `--bg` | #F8FAFC | #0F172A | Nền trang |
| `--surface` | #FFFFFF | #1E293B | Nền thẻ (card) |
| `--surface-2` | #F1F5F9 | #243247 | Nền phụ, ô nhập, hàng bảng khi hover |
| `--study` | #EDE9FE | #2A2352 | Nền thẻ học tập (bài học, flashcard) |
| `--text` | #0F172A | #F1F5F9 | Chữ chính |
| `--text-2` | #475569 | #CBD5E1 | Chữ phụ |
| `--text-3` | #526075 | #94A3B8 | Chú thích (≥ 4.5:1 cả trên nền tím nhạt và xám nhạt) |
| `--border` | #E2E8F0 | #334155 | Viền |
| `--primary` | #7C3AED | #7C3AED | Nút chức năng chính (chữ trắng 5.7:1) |
| `--primary-text` | #6D28D9 | #C4B5FD | Chữ/biểu tượng màu tím trên nền |
| `--accent` | #06B6D4 | #22D3EE | Điểm nhấn: biểu tượng, viền, vòng tiến trình. **Không** dùng làm màu chữ trên nền sáng (chỉ 2.4:1) |
| `--link` | #0E7490 | #22D3EE | Liên kết (cyan đậm để đạt 5.4:1 trên nền trắng) |
| `--success` / `--success-text` | #10B981 / #047857 | #10B981 / #34D399 | Hoàn thành |
| `--danger` / `--danger-text` | #EF4444 / #DC2626 | #EF4444 / #F87171 | Cảnh báo, câu trả lời sai |
| `--danger-strong` | #DC2626 | #DC2626 | Nền nút xóa (chữ trắng 4.8:1) |
| `--warning` / `--warning-text` | #F59E0B / #B45309 | #F59E0B / #FBBF24 | Sắp đến hạn, "Khó nhớ" |

**Gradient** (`--grad-hero`): tím #5B21B6 → #7C3AED → cyan #0891B2. Chỉ dùng cho banner Dashboard, vòng Pomodoro và thanh tiến độ chính. Không dùng cho chữ, không dùng cho mọi thẻ.

## 2. Kiểu chữ

- Tiêu đề: **Be Vietnam Pro** 600/700. Nội dung: **Inter** 400/500/600 (cả hai hỗ trợ đầy đủ tiếng Việt). Số liệu: Inter với `tabular-nums`.
- Thang chữ: 12 / 14 / 16 (nội dung) / 18 / 22 / 28 / 36 px, line-height 1.6 cho nội dung, 1.25 cho tiêu đề.
- Độ dài dòng nội dung bài học tối đa ~70 ký tự (`max-width: 70ch`).

## 3. Khoảng cách và bố cục

- Thang 4px: 4, 8, 12, 16, 20, 24, 32, 48.
- Sidebar 264px (thu gọn 76px). Nội dung tối đa 1280px, lề 16px (điện thoại) / 24px / 32px.
- Lưới Bento 12 cột trên máy tính, 6 cột trên máy tính bảng, 1 cột trên điện thoại.

## 4. Hình khối và chiều sâu

- Bo góc: `--r-sm` 12px (nút, ô nhập), `--r-md` 16px (thẻ), `--r-lg` 20px (banner, hộp thoại).
- Bóng: `--shadow-sm` cho thẻ, `--shadow-md` khi hover / hộp thoại. Chế độ tối dùng viền thay vì bóng đậm.

## 5. Thành phần

- **Nút**: `btn-primary` (tím, chữ trắng), `btn-secondary` (nền surface, viền), `btn-ghost` (không nền). Hover: đổi nền; focus: vòng 3px cyan; disabled: mờ 50%, không đổi con trỏ.
- **Thẻ**: nền surface, viền 1px, bo 16px, hover nâng 2px (chỉ với thẻ bấm được).
- **Huy hiệu (badge)**: nền mềm + chữ đậm cùng tông trạng thái.
- **Ô nhập**: cao 44px, bo 12px, viền `--border`, focus viền tím.
- **Trạng thái rỗng**: biểu tượng + một câu giải thích + một nút hành động thật.
- Chuyển trang: mờ dần + trượt 6px trong 200ms; tắt khi người dùng bật `prefers-reduced-motion`.

## 6. Hình ảnh và biểu tượng

- Biểu tượng: **Lucide**, nét 2px, một biểu tượng cố định cho mỗi chức năng (xem `NAV` trong `js/app.js`).
- Hình minh họa: SVG vẽ tay trong mã (robot AI, mạng nơ-ron, dữ liệu), không dùng ảnh stock, không dùng emoji làm biểu tượng.
