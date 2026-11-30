/* =========================================================================
   TRANG: Tổng quan · Quản lý môn học · Thư viện bài giảng · Chi tiết bài học
   ========================================================================= */
window.Pages = window.Pages || {};
(function (P) {
  const D = window.ALH_DATA, esc = U.esc, ic = U.icon;

  /* ------------------------------------------------------------------ */
  /* Hình minh họa banner (SVG vẽ tay: robot AI, mạng nơ-ron, dữ liệu)   */
  /* ------------------------------------------------------------------ */
  const heroArt =
    '<svg class="hero-art" viewBox="0 0 360 260" role="img" aria-label="Minh họa robot AI, mạng nơ-ron và dữ liệu số">' +
    '<g fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5">' +
      '<path d="M40 60 L110 40 L110 110 L40 150 Z M110 40 L180 70 M110 110 L180 70 M40 60 L40 150"/>' +
      '<path d="M250 30 L320 60 L300 130 L250 30 M300 130 L330 190"/>' +
    '</g>' +
    '<g fill="#fff">' +
      '<circle cx="40" cy="60" r="5"/><circle cx="110" cy="40" r="6"/><circle cx="110" cy="110" r="5"/><circle cx="40" cy="150" r="6"/>' +
      '<circle cx="250" cy="30" r="5"/><circle cx="320" cy="60" r="6"/><circle cx="300" cy="130" r="5"/><circle cx="330" cy="190" r="4"/>' +
    '</g>' +
    // Thanh dữ liệu
    '<g fill="rgba(255,255,255,.22)"><rect x="24" y="200" width="14" height="36" rx="4"/><rect x="44" y="184" width="14" height="52" rx="4"/><rect x="64" y="210" width="14" height="26" rx="4"/><rect x="84" y="170" width="14" height="66" rx="4"/></g>' +
    // Robot
    '<g transform="translate(150 62)">' +
      '<line x1="60" y1="0" x2="60" y2="22" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="60" cy="0" r="8" fill="#22D3EE"/>' +
      '<rect x="0" y="22" width="120" height="96" rx="28" fill="#fff"/>' +
      '<rect x="14" y="40" width="92" height="52" rx="18" fill="#0F172A"/>' +
      '<circle cx="42" cy="66" r="9" fill="#22D3EE"/><circle cx="78" cy="66" r="9" fill="#22D3EE"/>' +
      '<path d="M48 104 Q60 112 72 104" stroke="#7C3AED" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="-12" y="56" width="12" height="30" rx="6" fill="#EDE9FE"/><rect x="120" y="56" width="12" height="30" rx="6" fill="#EDE9FE"/>' +
      '<rect x="22" y="126" width="76" height="58" rx="20" fill="rgba(255,255,255,.9)"/>' +
      // Sách mở
      '<path d="M36 146 Q48 140 60 146 Q72 140 84 146 L84 172 Q72 166 60 172 Q48 166 36 172 Z" fill="#7C3AED"/>' +
      '<line x1="60" y1="146" x2="60" y2="172" stroke="#EDE9FE" stroke-width="2"/>' +
    '</g>' +
    // Bong bóng chat
    '<g transform="translate(262 150)"><rect width="84" height="46" rx="16" fill="#fff"/><path d="M14 46 L10 60 L28 46 Z" fill="#fff"/>' +
      '<circle cx="26" cy="23" r="5" fill="#7C3AED"/><circle cx="42" cy="23" r="5" fill="#06B6D4"/><circle cx="58" cy="23" r="5" fill="#7C3AED"/></g>' +
    '</svg>';
  P.heroArt = heroArt;

  /* ------------------------------------------------------------------ */
  /* TRANG 1: DASHBOARD                                                   */
  /* ------------------------------------------------------------------ */
  P.dashboard = {
    title: 'Tổng quan',
    render: function () {
      const s = Store.get(), st = U.stats(), today = Store.todayISO();
      const name = s.settings.name ? ', ' + esc(s.settings.name) : '';
      const next = D.lessons.find(function (l) { return !s.lessonsDone[l.id]; });
      const startHref = next ? '#lesson--' + next.id : '#library';

      const lastQuiz = st.lastQuiz
        ? '<strong class="stat-value">' + st.lastQuiz.score + '/' + st.lastQuiz.total + '</strong><span class="stat-note">' + esc(st.lastQuiz.title) + '</span>'
        : '<strong class="stat-value muted">—</strong><span class="stat-note">Chưa có dữ liệu</span>';

      const statCards = [
        { icon: 'book-check', tone: 'violet', label: 'Bài học đã hoàn thành', value: st.lessonsDone + '<small>/' + st.lessonsTotal + '</small>', note: st.lessonsDone ? 'Tiếp tục nhé!' : 'Chưa có bài nào' , href: '#library' },
        { icon: 'timer', tone: 'cyan', label: 'Thời gian học tập', value: U.fmtMinutes(st.focusMin), note: st.focusCount + ' phiên Pomodoro', href: '#pomodoro' },
        { icon: 'calendar-clock', tone: st.overdue.length ? 'red' : 'amber', label: 'Nội dung cần ôn lại', value: String(st.dueReviews.length), note: st.overdue.length ? st.overdue.length + ' mục quá hạn' : 'Đến hạn hôm nay', href: '#spaced' },
        { icon: 'target', tone: 'emerald', label: 'Tiến độ môn học', value: Math.round(st.coursePct) + '%', note: U.progressBar(st.coursePct, 'Tiến độ môn học'), href: '#progress', raw: true },
      ];

      const statsHtml = statCards.map(function (c) {
        return '<a class="card stat-card hoverable" href="' + c.href + '">' +
          '<span class="stat-icon tone-' + c.tone + '">' + ic(c.icon) + '</span>' +
          '<span class="stat-label">' + c.label + '</span>' +
          '<strong class="stat-value">' + c.value + '</strong>' +
          '<span class="stat-note">' + (c.raw ? c.note : esc(c.note)) + '</span></a>';
      }).join('') +
        '<a class="card stat-card hoverable" href="#quiz"><span class="stat-icon tone-slate">' + ic('clipboard-check') + '</span><span class="stat-label">Kết quả luyện tập gần nhất</span>' + lastQuiz + '</a>';

      // Nhiệm vụ hôm nay
      const todayTasks = s.tasks.filter(function (t) { return t.status !== 'done' && t.due && t.due <= today; })
        .sort(function (a, b) { return a.due < b.due ? -1 : 1; }).slice(0, 5);
      let tasksHtml = '';
      if (todayTasks.length) {
        tasksHtml = '<ul class="check-list">' + todayTasks.map(function (t) {
          const late = t.due < today;
          return '<li><label class="check"><input type="checkbox" data-action="task-done" data-id="' + t.id + '"><span>' + esc(t.title) + '</span></label>' +
            '<span class="badge ' + (late ? 'badge-danger' : 'badge-warn') + '">' + U.relDay(t.due) + '</span></li>';
        }).join('') + '</ul>';
      } else {
        tasksHtml = U.empty('list-todo', 'Không có nhiệm vụ đến hạn', 'Tạo nhiệm vụ và đặt hạn trong trang Quản lý môn học.', '<a class="btn btn-secondary btn-sm" href="#course">' + ic('plus') + 'Thêm nhiệm vụ</a>');
      }
      if (st.dueReviews.length) {
        tasksHtml += '<a class="inline-cta" href="#spaced">' + ic('repeat') + '<span>' + st.dueReviews.length + ' nội dung cần ôn tập hôm nay</span>' + ic('chevron-right') + '</a>';
      }

      // Lịch học tuần này
      const wk = U.currentWeek();
      let scheduleHtml;
      if (wk === null) {
        scheduleHtml = U.empty('calendar-days', 'Chưa đặt ngày bắt đầu học', 'Chọn ngày bắt đầu để website tính tuần học hiện tại theo kế hoạch tham khảo.',
          '<form class="inline-form" data-form="start-date"><label class="sr-only" for="dashStart">Ngày bắt đầu học</label><input type="date" id="dashStart" required class="input"><button class="btn btn-primary btn-sm" type="submit">Lưu</button></form>');
      } else if (wk === 0) {
        scheduleHtml = '<p class="muted">Khóa học bắt đầu ngày ' + U.fmtDate(s.settings.startDate) + '.</p>';
      } else if (wk > D.weeklyPlan.length) {
        scheduleHtml = '<p>Bạn đã đi hết ' + D.weeklyPlan.length + ' tuần của kế hoạch tham khảo. Xem lại nội dung cần cải thiện trong trang <a href="#progress">Tiến độ</a>.</p>';
      } else {
        const w = D.weeklyPlan[wk - 1];
        scheduleHtml = '<div class="week-now"><span class="badge badge-primary">Tuần ' + wk + '</span><h3>' + esc(w.focus) + '</h3></div>' +
          '<ul class="dot-list">' + w.tasks.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
          (w.lesson ? '<a class="btn btn-secondary btn-sm" href="#lesson--' + w.lesson + '">' + ic('book-open') + 'Mở bài học</a>' : '<a class="btn btn-secondary btn-sm" href="#quiz">' + ic('clipboard-check') + 'Làm bài kiểm tra</a>');
      }

      // Nội dung cần ôn
      const due = st.dueReviews.slice().sort(function (a, b) { return a.due < b.due ? -1 : 1; }).slice(0, 4);
      const reviewHtml = due.length
        ? '<ul class="review-mini">' + due.map(function (r) {
            return '<li><span>' + esc(r.title) + '</span><span class="badge ' + (r.due < today ? 'badge-danger' : 'badge-warn') + '">' + U.relDay(r.due) + '</span></li>';
          }).join('') + '</ul><a class="btn btn-secondary btn-sm" href="#spaced">' + ic('repeat') + 'Ôn ngay</a>'
        : U.empty('calendar-check', 'Chưa có nội dung đến hạn', 'Đánh giá flashcard "Chưa nhớ" hoặc "Khó nhớ" sẽ tự thêm vào lịch ôn.', '<a class="btn btn-secondary btn-sm" href="#recall">' + ic('layers') + 'Luyện flashcard</a>');

      // Phương pháp học thông minh – quy trình 10 bước
      const flow = [
        ['library', 'book-open', 'Chọn bài học'], ['tools', 'file-search', 'Đọc / ChatPDF'], ['pomodoro', 'timer', 'Pomodoro'],
        ['tutor', 'sparkles', 'Hỏi gia sư AI'], ['socratic', 'messages-square', 'Socratic'], ['recall', 'layers', 'Active Recall'],
        ['spaced', 'repeat', 'Spaced Repetition'], ['tools', 'globe', 'SciSpace / Perplexity'], ['quiz', 'clipboard-check', 'Kiểm tra'], ['progress', 'chart-line', 'Theo dõi tiến độ']
      ];
      const flowHtml = '<ol class="flow">' + flow.map(function (f, i) {
        return '<li><a href="#' + f[0] + '"><span class="flow-num">' + (i + 1) + '</span>' + ic(f[1]) + '<span>' + f[2] + '</span></a></li>';
      }).join('') + '</ol>';

      const methods = [
        ['pomodoro', 'timer', 'Pomodoro', '25 phút tập trung, 5 phút nghỉ.', 'cyan'],
        ['recall', 'layers', 'Active Recall', 'Tự nhớ lại trước khi xem đáp án.', 'violet'],
        ['spaced', 'repeat', 'Spaced Repetition', 'Ôn lại sau 1 – 3 – 7 – 14 – 30 ngày.', 'emerald'],
        ['socratic', 'messages-square', 'Socratic', 'Tự tìm câu trả lời qua câu hỏi gợi mở.', 'amber']
      ];
      const methodsHtml = methods.map(function (m) {
        return '<a class="method hoverable" href="#' + m[0] + '"><span class="stat-icon tone-' + m[4] + '">' + ic(m[1]) + '</span><span><strong>' + m[2] + '</strong><small>' + m[3] + '</small></span></a>';
      }).join('');

      return '' +
        '<header class="page-head greet"><div><p class="eyebrow">' + esc(greetingByTime()) + name + '</p>' +
        '<h1 tabindex="-1">Chào mừng bạn đến với AI Learning Hub. Hôm nay, bạn muốn học điều gì?</h1></div></header>' +

        '<section class="hero" aria-labelledby="heroTitle">' +
          '<div class="hero-text">' +
            '<span class="hero-chip">' + ic('graduation-cap') + 'Môn học</span>' +
            '<h2 id="heroTitle">Công nghệ số, trí tuệ nhân tạo và ứng dụng</h2>' +
            '<p>Không gian học tập số dành cho sinh viên: học bài, tập trung với Pomodoro, ghi nhớ bằng Active Recall và Spaced Repetition, rèn tư duy Socratic và dùng AI đúng cách.</p>' +
            '<p class="hero-motto">Học chủ động – Tư duy sáng tạo – Làm chủ công nghệ</p>' +
          '</div>' + heroArt +
        '</section>' +

        '<nav class="quick" aria-label="Truy cập nhanh">' +
          '<a class="quick-btn primary" href="' + startHref + '">' + ic('play') + '<span><strong>Bắt đầu học</strong><small>' + (next ? esc('Bài ' + next.chapter + ': ' + next.title) : 'Bạn đã học hết các bài') + '</small></span></a>' +
          '<a class="quick-btn" href="#tutor">' + ic('sparkles') + '<span><strong>Hỏi gia sư AI</strong><small>9 chế độ hỗ trợ</small></span></a>' +
          '<a class="quick-btn" href="#recall">' + ic('layers') + '<span><strong>Ôn tập kiến thức</strong><small>Flashcard &amp; lịch ôn</small></span></a>' +
          '<a class="quick-btn" href="#quiz">' + ic('clipboard-check') + '<span><strong>Làm bài kiểm tra</strong><small>Chấm điểm tự động</small></span></a>' +
        '</nav>' +

        '<section class="stats-grid" aria-label="Thống kê học tập">' + statsHtml + '</section>' +

        '<div class="bento">' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('list-todo') + 'Nhiệm vụ hôm nay</h2><a href="#course" class="link-sm">Tất cả</a></div>' + tasksHtml + '</section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('calendar-days') + 'Lịch học tuần này</h2><a href="#course" class="link-sm">Kế hoạch</a></div>' + scheduleHtml + '</section>' +
          '<section class="card b-5"><div class="card-head"><h2>' + ic('repeat') + 'Nội dung cần ôn tập</h2></div>' + reviewHtml + '</section>' +
          '<section class="card b-7"><div class="card-head"><h2>' + ic('brain') + 'Phương pháp học tập thông minh</h2></div><div class="methods">' + methodsHtml + '</div></section>' +
          '<section class="card b-12 study-bg"><div class="card-head"><h2>' + ic('route') + 'Quy trình học gợi ý</h2><span class="muted small">Chọn bước bất kỳ – không bắt buộc làm đủ 10 bước</span></div>' + flowHtml + '</section>' +
        '</div>';
    },
    mount: function (root) {
      root.addEventListener('change', function (e) {
        const cb = e.target.closest('[data-action="task-done"]');
        if (!cb) return;
        Store.update(function (s) { const t = s.tasks.find(function (x) { return x.id === cb.dataset.id; }); if (t) { t.status = 'done'; t.doneAt = Date.now(); } });
        Store.log('task', 'Hoàn thành nhiệm vụ');
        U.toast('Đã đánh dấu hoàn thành', 'success');
        App.rerender();
      });
      root.addEventListener('submit', function (e) {
        const f = e.target.closest('[data-form="start-date"]');
        if (!f) return;
        e.preventDefault();
        const v = f.querySelector('input').value;
        if (!v) return;
        Store.update(function (s) { s.settings.startDate = v; });
        U.toast('Đã lưu ngày bắt đầu học', 'success');
        App.rerender();
      });
    }
  };

  function greetingByTime() {
    const h = new Date().getHours();
    if (h < 11) return 'Chào buổi sáng';
    if (h < 14) return 'Chào buổi trưa';
    if (h < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
  }

  /* ------------------------------------------------------------------ */
  /* TRANG 2: QUẢN LÝ MÔN HỌC                                             */
  /* ------------------------------------------------------------------ */
  let taskFilter = 'all';
  P.course = {
    title: 'Quản lý môn học',
    render: function () {
      const s = Store.get(), today = Store.todayISO();
      const projectLink = Store.getLink('project');
      const driveLink = Store.getLink('drive');
      const sheetsLink = Store.getLink('sheets');

      const projectBtn = projectLink
        ? '<a class="btn btn-primary" href="' + esc(projectLink) + '" target="_blank" rel="noopener noreferrer">' + ic('folder-kanban') + 'Mở Project quản lý môn học' + ic('external-link', 'ext') + '</a>'
        : '<button class="btn btn-primary" type="button" data-action="not-configured" data-key="ChatGPT Project">' + ic('folder-kanban') + 'Mở Project quản lý môn học</button>';

      const wk = U.currentWeek();
      const planRows = D.weeklyPlan.map(function (w) {
        const cur = wk === w.week;
        const l = w.lesson ? U.lesson(w.lesson) : null;
        const done = l && s.lessonsDone[l.id];
        let dates = '';
        if (s.settings.startDate) {
          const a = Store.addDaysISO(s.settings.startDate, (w.week - 1) * 7), b = Store.addDaysISO(a, 6);
          dates = U.fmtDate(a).slice(0, 5) + ' – ' + U.fmtDate(b).slice(0, 5);
        }
        return '<li class="plan-row' + (cur ? ' current' : '') + '">' +
          '<span class="plan-week">Tuần ' + w.week + (dates ? '<small>' + dates + '</small>' : '') + '</span>' +
          '<span class="plan-focus"><strong>' + esc(w.focus) + '</strong><small>' + w.tasks.map(esc).join(' · ') + '</small></span>' +
          '<span class="plan-state">' + (cur ? '<span class="badge badge-primary">Tuần này</span>' : '') + (done ? '<span class="badge badge-success">' + ic('check') + 'Đã học</span>' : '') + '</span>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-action="seed-week" data-week="' + w.week + '" aria-label="Thêm nhiệm vụ tuần ' + w.week + ' vào danh sách">' + ic('list-plus') + '<span class="hide-sm">Thêm nhiệm vụ</span></button></li>';
      }).join('');

      const tasks = s.tasks.slice().sort(function (a, b) {
        const ad = a.due || '9999', bd = b.due || '9999';
        return ad < bd ? -1 : ad > bd ? 1 : a.createdAt - b.createdAt;
      });
      const counts = { all: tasks.length, todo: 0, doing: 0, done: 0 };
      tasks.forEach(function (t) { counts[t.status]++; });
      const shown = tasks.filter(function (t) { return taskFilter === 'all' || t.status === taskFilter; });
      const pct = tasks.length ? counts.done / tasks.length * 100 : 0;
      const statusLabel = { todo: 'Chưa làm', doing: 'Đang làm', done: 'Hoàn thành' };

      const taskRows = shown.length ? shown.map(function (t) {
        const late = t.status !== 'done' && t.due && t.due < today;
        return '<tr class="' + (t.status === 'done' ? 'is-done' : '') + '">' +
          '<td class="td-check"><input type="checkbox" aria-label="Đánh dấu hoàn thành: ' + esc(t.title) + '" data-action="toggle-task" data-id="' + t.id + '"' + (t.status === 'done' ? ' checked' : '') + '></td>' +
          '<td><span class="task-title">' + esc(t.title) + '</span>' + (t.lesson ? '<small class="muted">' + esc(U.lessonTitle(t.lesson)) + '</small>' : '') + '</td>' +
          '<td>' + (t.due ? '<span class="due' + (late ? ' late' : '') + '">' + U.fmtDate(t.due) + '<small>' + U.relDay(t.due) + '</small></span>' : '<span class="muted">—</span>') + '</td>' +
          '<td><label class="sr-only" for="st-' + t.id + '">Trạng thái</label><select id="st-' + t.id + '" class="input input-sm status-' + t.status + '" data-action="task-status" data-id="' + t.id + '">' +
            ['todo', 'doing', 'done'].map(function (k) { return '<option value="' + k + '"' + (t.status === k ? ' selected' : '') + '>' + statusLabel[k] + '</option>'; }).join('') + '</select></td>' +
          '<td class="td-act"><button class="icon-btn sm" type="button" data-action="del-task" data-id="' + t.id + '" aria-label="Xóa nhiệm vụ ' + esc(t.title) + '">' + ic('trash-2') + '</button></td></tr>';
      }).join('') : '';

      const deadlines = tasks.filter(function (t) { return t.due && t.status !== 'done'; }).slice(0, 6);
      const deadlineHtml = deadlines.length ? '<ul class="deadlines">' + deadlines.map(function (t) {
        const n = U.daysBetween(today, t.due);
        const cls = n < 0 ? 'late' : n <= 2 ? 'soon' : '';
        return '<li class="' + cls + '"><span class="dl-date"><strong>' + t.due.slice(8, 10) + '</strong><small>Th' + Number(t.due.slice(5, 7)) + '</small></span><span class="dl-text">' + esc(t.title) + '<small>' + U.relDay(t.due) + '</small></span></li>';
      }).join('') + '</ul>' : U.empty('calendar-x', 'Chưa có thời hạn nào', 'Thêm nhiệm vụ có hạn nộp để theo dõi tại đây.');

      const lessonOpts = '<option value="">Không gắn bài học</option>' + D.lessons.map(function (l) { return '<option value="' + l.id + '">Bài ' + l.chapter + '. ' + esc(l.title) + '</option>'; }).join('');

      // Tài liệu môn học (chỉ liệt kê tài liệu có đường dẫn thật)
      const mats = [];
      D.lessons.forEach(function (l) {
        ['pdf', 'slide', 'video'].forEach(function (k) { if (l.materials[k]) mats.push({ l: l, k: k, url: l.materials[k] }); });
      });
      const matLabel = { pdf: 'PDF', slide: 'Slide', video: 'Video' };
      const refs = [];
      D.lessons.forEach(function (l) { (l.refs || []).forEach(function (r) { refs.push({ l: l, r: r }); }); });
      const docsHtml =
        '<ul class="doc-list">' +
          '<li>' + ic('hard-drive') + '<span><strong>Thư mục Google Drive của môn học</strong><small>' + (driveLink ? 'Đã cấu hình' : 'Chưa được cấu hình') + '</small></span>' +
            (driveLink ? '<a class="btn btn-secondary btn-sm" href="' + esc(driveLink) + '" target="_blank" rel="noopener noreferrer">Mở' + ic('external-link', 'ext') + '</a>' : '<a class="btn btn-ghost btn-sm" href="#preferences">Cấu hình</a>') + '</li>' +
          '<li>' + ic('sheet') + '<span><strong>Google Sheets quản lý học tập</strong><small>' + (sheetsLink ? 'Đã cấu hình' : 'Chưa được cấu hình') + '</small></span>' +
            (sheetsLink ? '<a class="btn btn-secondary btn-sm" href="' + esc(sheetsLink) + '" target="_blank" rel="noopener noreferrer">Mở' + ic('external-link', 'ext') + '</a>' : '<a class="btn btn-ghost btn-sm" href="#preferences">Cấu hình</a>') + '</li>' +
          refs.map(function (x) { return '<li>' + ic('link') + '<span><strong>' + esc(x.r.label) + '</strong><small>Nguồn tham khảo · Bài ' + x.l.chapter + '</small></span><a class="btn btn-secondary btn-sm" href="' + esc(x.r.url) + '" target="_blank" rel="noopener noreferrer">Mở' + ic('external-link', 'ext') + '</a></li>'; }).join('') +
          mats.map(function (m) { return '<li>' + ic(m.k === 'video' ? 'video' : 'file-text') + '<span><strong>' + esc(m.l.title) + '</strong><small>' + matLabel[m.k] + '</small></span><a class="btn btn-secondary btn-sm" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">Mở' + ic('external-link', 'ext') + '</a></li>'; }).join('') +
        '</ul>' +
        (mats.length ? '' : '<p class="muted small">Chưa có tệp PDF/slide/video nào được gắn vào bài học. Giảng viên bổ sung đường dẫn trong <code>js/data.js</code> (trường <code>materials</code>).</p>');

      const projectName = window.ALH_CONFIG.projectName;
      return U.pageHead('Quản lý môn học', 'Công nghệ số, trí tuệ nhân tạo và ứng dụng · kết nối với ChatGPT Project của môn học' +
          (projectLink && projectName ? '<br><span class="small muted">Đang liên kết tới Project: <strong>' + esc(projectName) + '</strong></span>' : ''), projectBtn, 'ChatGPT Project') +
        (projectLink ? '' : U.notice('warn', '<strong>Chưa cấu hình đường dẫn ChatGPT Project.</strong> Thêm đường dẫn trong <a href="#preferences">Cài đặt giao diện → Liên kết</a> hoặc trong tệp <code>js/config.js</code>.')) +
        U.notice('info', 'Website chỉ mở ChatGPT Project qua đường dẫn. Nhiệm vụ và tiến độ trên trang này <strong>không tự đồng bộ</strong> với ChatGPT Project.') +

        '<div class="bento">' +
          '<section class="card b-7"><div class="card-head"><h2>' + ic('info') + 'Giới thiệu môn học</h2>' + U.refBadge() + '</div>' +
            '<p>Môn học giúp sinh viên – kể cả sinh viên không chuyên công nghệ thông tin – hiểu nền tảng của công nghệ số, chuyển đổi số và trí tuệ nhân tạo, đồng thời biết sử dụng các công cụ AI một cách hiệu quả, an toàn và có trách nhiệm trong học tập, công việc.</p>' +
            '<p class="muted small">Nội dung trên website là bộ bài học tham khảo do nhóm xây dựng website biên soạn. Hãy đối chiếu với đề cương chính thức của giảng viên.</p>' +
            ((window.ALH_CONFIG.authors || []).length
              ? '<h3 class="side-h">Sinh viên thực hiện</h3><ul class="authors">' + window.ALH_CONFIG.authors.map(function (a) {
                  return '<li><span class="author-avatar" aria-hidden="true">' + esc(a.name.trim().split(/\s+/).pop().charAt(0)) + '</span><span><strong>' + esc(a.name) + '</strong>' + (a.id ? '<small>MSSV: ' + esc(a.id) + '</small>' : '') + '</span></li>';
                }).join('') + '</ul>'
              : '') +
            '</section>' +
          '<section class="card b-5"><div class="card-head"><h2>' + ic('flag') + 'Mục tiêu học tập</h2></div><ol class="goal-list">' + D.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ol></section>' +

          '<section class="card b-12"><div class="card-head"><h2>' + ic('list-tree') + 'Đề cương: chương và chủ đề</h2><a class="link-sm" href="#library">Mở thư viện</a></div>' +
            '<div class="syllabus">' + D.lessons.map(function (l) {
              return '<a class="syl-item hoverable" href="#lesson--' + l.id + '"><span class="syl-num">' + l.chapter + '</span><span><strong>' + esc(l.title) + '</strong><small>' + l.sections.map(function (x) { return esc(x.h); }).join(' · ') + '</small></span>' +
                (s.lessonsDone[l.id] ? '<span class="badge badge-success">' + ic('check') + '</span>' : '') + '</a>';
            }).join('') + '</div></section>' +

          '<section class="card b-12"><div class="card-head"><h2>' + ic('calendar-range') + 'Kế hoạch học tập theo tuần</h2>' +
            '<form class="inline-form" data-form="start-date"><label for="courseStart" class="small muted">Ngày bắt đầu</label><input type="date" id="courseStart" class="input input-sm" value="' + esc(s.settings.startDate) + '"><button class="btn btn-secondary btn-sm" type="submit">Lưu</button></form></div>' +
            '<p class="muted small">Kế hoạch 10 tuần tham khảo. Bấm “Thêm nhiệm vụ” để chép các việc của tuần vào bảng nhiệm vụ bên dưới (có hạn là cuối tuần đó nếu đã đặt ngày bắt đầu).</p>' +
            '<ol class="plan">' + planRows + '</ol></section>' +

          '<section class="card b-8" id="tasks"><div class="card-head"><h2>' + ic('list-checks') + 'Quản lý nhiệm vụ</h2><span class="muted small">' + counts.done + '/' + counts.all + ' hoàn thành</span></div>' +
            U.progressBar(pct, 'Tiến độ nhiệm vụ') +
            '<form class="task-form" data-form="add-task">' +
              '<label class="sr-only" for="taskTitle">Tên nhiệm vụ</label><input id="taskTitle" class="input" required maxlength="140" placeholder="Ví dụ: Nộp bài tập chương 3">' +
              '<label class="sr-only" for="taskDue">Hạn hoàn thành</label><input id="taskDue" type="date" class="input">' +
              '<label class="sr-only" for="taskLesson">Bài học liên quan</label><select id="taskLesson" class="input">' + lessonOpts + '</select>' +
              '<button class="btn btn-primary" type="submit">' + ic('plus') + 'Thêm</button></form>' +
            '<div class="seg" role="group" aria-label="Lọc theo trạng thái">' +
              [['all', 'Tất cả'], ['todo', 'Chưa làm'], ['doing', 'Đang làm'], ['done', 'Hoàn thành']].map(function (f) {
                return '<button type="button" class="seg-btn' + (taskFilter === f[0] ? ' active' : '') + '" aria-pressed="' + (taskFilter === f[0]) + '" data-action="task-filter" data-f="' + f[0] + '">' + f[1] + ' <span class="count">' + counts[f[0]] + '</span></button>';
              }).join('') + '</div>' +
            (shown.length ? '<div class="table-wrap"><table class="table"><thead><tr><th scope="col"><span class="sr-only">Xong</span></th><th scope="col">Nhiệm vụ</th><th scope="col">Hạn</th><th scope="col">Trạng thái</th><th scope="col"><span class="sr-only">Xóa</span></th></tr></thead><tbody>' + taskRows + '</tbody></table></div>'
              : U.empty('clipboard-list', tasks.length ? 'Không có nhiệm vụ ở trạng thái này' : 'Chưa có nhiệm vụ nào', tasks.length ? '' : 'Thêm nhiệm vụ ở ô phía trên hoặc chép từ kế hoạch tuần.')) +
          '</section>' +
          '<section class="card b-4"><div class="card-head"><h2>' + ic('alarm-clock') + 'Theo dõi thời hạn</h2></div>' + deadlineHtml + '</section>' +
          '<section class="card b-12"><div class="card-head"><h2>' + ic('folder-open') + 'Tài liệu môn học</h2></div>' + docsHtml + '</section>' +
        '</div>';
    },
    mount: function (root) {
      root.addEventListener('submit', function (e) {
        const f = e.target;
        if (f.dataset.form === 'add-task') {
          e.preventDefault();
          const title = f.querySelector('#taskTitle').value.trim();
          if (!title) return;
          Store.update(function (s) {
            s.tasks.push({ id: Store.uid('t'), title: title, due: f.querySelector('#taskDue').value, lesson: f.querySelector('#taskLesson').value, status: 'todo', createdAt: Date.now() });
          });
          U.toast('Đã thêm nhiệm vụ', 'success');
          App.rerender(function () { const el = document.getElementById('taskTitle'); if (el) el.focus(); });
        }
        if (f.dataset.form === 'start-date') {
          e.preventDefault();
          const v = f.querySelector('input').value;
          Store.update(function (s) { s.settings.startDate = v; });
          U.toast(v ? 'Đã lưu ngày bắt đầu học' : 'Đã xóa ngày bắt đầu', 'success');
          App.rerender();
        }
      });
      root.addEventListener('change', function (e) {
        const t = e.target;
        if (t.dataset.action === 'toggle-task' || t.dataset.action === 'task-status') {
          const val = t.dataset.action === 'toggle-task' ? (t.checked ? 'done' : 'todo') : t.value;
          Store.update(function (s) {
            const k = s.tasks.find(function (x) { return x.id === t.dataset.id; });
            if (k) { k.status = val; k.doneAt = val === 'done' ? Date.now() : null; }
          });
          if (val === 'done') Store.log('task', 'Hoàn thành nhiệm vụ');
          App.rerender();
        }
      });
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'task-filter') { taskFilter = b.dataset.f; App.rerender(); }
        if (a === 'del-task') {
          U.confirm('Xóa nhiệm vụ?', 'Nhiệm vụ sẽ bị xóa khỏi trình duyệt này.', 'Xóa', true).then(function (ok) {
            if (!ok) return;
            Store.update(function (s) { s.tasks = s.tasks.filter(function (x) { return x.id !== b.dataset.id; }); });
            App.rerender();
          });
        }
        if (a === 'seed-week') {
          const w = D.weeklyPlan[Number(b.dataset.week) - 1];
          const sd = Store.get().settings.startDate;
          const due = sd ? Store.addDaysISO(sd, (w.week - 1) * 7 + 6) : '';
          let added = 0;
          Store.update(function (s) {
            w.tasks.forEach(function (title) {
              const t = 'Tuần ' + w.week + ': ' + title;
              if (!s.tasks.some(function (x) { return x.title === t; })) { s.tasks.push({ id: Store.uid('t'), title: t, due: due, lesson: w.lesson || '', status: 'todo', createdAt: Date.now() }); added++; }
            });
          });
          U.toast(added ? 'Đã thêm ' + added + ' nhiệm vụ của tuần ' + w.week : 'Các nhiệm vụ tuần ' + w.week + ' đã có trong danh sách', added ? 'success' : 'info');
          App.rerender();
        }
      });
    }
  };

  /* ------------------------------------------------------------------ */
  /* TRANG 3: THƯ VIỆN BÀI GIẢNG                                          */
  /* ------------------------------------------------------------------ */
  const lib = { q: '', chapter: '', type: '' };
  P.library = {
    title: 'Bài giảng và tài liệu',
    render: function () {
      return U.pageHead('Bài giảng và thư viện tài liệu', '8 chủ đề tham khảo của môn Công nghệ số, trí tuệ nhân tạo và ứng dụng. ' + U.refBadge(), '', 'Thư viện') +
        '<div class="filters card">' +
          '<div class="field grow"><label for="libQ">Tìm trong thư viện</label><div class="input-icon">' + ic('search') + '<input id="libQ" type="search" class="input" placeholder="Tên bài, thuật ngữ, nội dung…" value="' + esc(lib.q) + '"></div></div>' +
          '<div class="field"><label for="libCh">Chương</label><select id="libCh" class="input"><option value="">Tất cả chương</option>' + D.lessons.map(function (l) { return '<option value="' + l.chapter + '"' + (String(lib.chapter) === String(l.chapter) ? ' selected' : '') + '>Chương ' + l.chapter + '</option>'; }).join('') + '</select></div>' +
          '<div class="field"><label for="libType">Loại tài liệu</label><select id="libType" class="input">' +
            [['', 'Tất cả loại'], ['read', 'Bài đọc trên web'], ['ref', 'Có nguồn tham khảo'], ['pdf', 'Tài liệu PDF'], ['slide', 'Slide'], ['video', 'Video tham khảo']].map(function (o) { return '<option value="' + o[0] + '"' + (lib.type === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') +
          '</select></div>' +
        '</div>' +
        '<p class="result-count muted small" id="libCount" aria-live="polite"></p>' +
        '<div class="lesson-grid" id="libGrid"></div>';
    },
    mount: function (root) {
      const grid = root.querySelector('#libGrid'), count = root.querySelector('#libCount');
      function draw() {
        const s = Store.get();
        const q = U.normalize(lib.q);
        const list = D.lessons.filter(function (l) {
          if (lib.chapter && String(l.chapter) !== String(lib.chapter)) return false;
          if (lib.type === 'ref' && !(l.refs || []).length) return false;
          if (lib.type && lib.type !== 'read' && lib.type !== 'ref' && !l.materials[lib.type]) return false;
          if (q) {
            const hay = U.normalize(l.title + ' ' + l.desc + ' ' + l.sections.map(function (x) { return x.h + ' ' + x.html.replace(/<[^>]+>/g, ' '); }).join(' ') + ' ' + l.terms.map(function (t) { return t.join(' '); }).join(' '));
            if (hay.indexOf(q) === -1) return false;
          }
          return true;
        });
        count.textContent = list.length + ' bài học phù hợp';
        if (!list.length) {
          const typeMsg = lib.type && lib.type !== 'read' && lib.type !== 'ref' ? 'Chưa có bài nào được gắn tài liệu loại này. Giảng viên bổ sung đường dẫn thật trong js/data.js.' : 'Thử từ khóa khác hoặc bỏ bớt bộ lọc.';
          grid.innerHTML = U.empty('search-x', 'Không tìm thấy bài học', typeMsg, '<button class="btn btn-secondary btn-sm" type="button" data-action="clear-filter">Xóa bộ lọc</button>');
        } else {
          grid.innerHTML = list.map(function (l) {
            const done = !!s.lessonsDone[l.id];
            const matCount = ['pdf', 'slide', 'video'].filter(function (k) { return l.materials[k]; }).length + (l.refs || []).length;
            return '<article class="lesson-card' + (done ? ' done' : '') + '">' +
              '<div class="lc-top"><span class="lc-icon">' + ic(l.icon) + '</span><span class="badge">Chương ' + l.chapter + '</span>' + (done ? '<span class="badge badge-success">' + ic('check') + 'Đã học</span>' : '') + '</div>' +
              '<h2><a href="#lesson--' + l.id + '" class="stretched">' + esc(l.title) + '</a></h2>' +
              '<p>' + esc(l.desc) + '</p>' +
              '<div class="lc-meta"><span>' + ic('clock') + l.minutes + ' phút</span><span>' + ic('help-circle') + l.questions.length + ' câu hỏi ôn</span><span>' + ic('paperclip') + (matCount ? matCount + ' tài liệu' : 'Bài đọc') + '</span></div>' +
              '</article>';
          }).join('');
        }
        U.refreshIcons();
      }
      root.querySelector('#libQ').addEventListener('input', function (e) { lib.q = e.target.value; draw(); });
      root.querySelector('#libCh').addEventListener('change', function (e) { lib.chapter = e.target.value; draw(); });
      root.querySelector('#libType').addEventListener('change', function (e) { lib.type = e.target.value; draw(); });
      root.addEventListener('click', function (e) {
        if (e.target.closest('[data-action="clear-filter"]')) { lib.q = ''; lib.chapter = ''; lib.type = ''; App.rerender(); }
      });
      draw();
    }
  };

  /* ------------------------------------------------------------------ */
  /* CHI TIẾT BÀI HỌC                                                    */
  /* ------------------------------------------------------------------ */
  P.lesson = {
    title: 'Bài học',
    render: function (params) {
      const l = U.lesson(params[0]);
      if (!l) return U.pageHead('Không tìm thấy bài học', '') + U.empty('file-question', 'Bài học không tồn tại', 'Đường dẫn có thể đã thay đổi.', '<a class="btn btn-primary" href="#library">Về thư viện</a>');
      this.title = l.title;
      const s = Store.get(), done = !!s.lessonsDone[l.id];
      const idx = D.lessons.indexOf(l), prev = D.lessons[idx - 1], next = D.lessons[idx + 1];
      const matLabel = { pdf: ['file-text', 'Tài liệu PDF'], slide: ['presentation', 'Slide bài giảng'], video: ['video', 'Video tham khảo'] };
      const matList = ['pdf', 'slide', 'video'].filter(function (k) { return l.materials[k]; });
      const mats = matList.length
        ? '<ul class="doc-list">' + matList.map(function (k) {
            return '<li>' + ic(matLabel[k][0]) + '<span><strong>' + matLabel[k][1] + '</strong><small>Mở trong thẻ mới</small></span><a class="btn btn-secondary btn-sm" href="' + esc(l.materials[k]) + '" target="_blank" rel="noopener noreferrer">Mở' + ic('external-link', 'ext') + '</a></li>';
          }).join('') + '</ul>'
        : '<p class="muted small">Chưa có PDF, slide hay video chính thức cho bài này. Giảng viên bổ sung đường dẫn thật trong <code>js/data.js</code> (trường <code>materials</code>) hoặc đặt tệp vào thư mục Google Drive của môn học.</p>';
      const cardCount = D.flashcards.filter(function (f) { return f.lesson === l.id; }).length;

      return '<nav class="crumbs" aria-label="Vị trí"><a href="#library">Thư viện</a>' + ic('chevron-right') + '<span>Chương ' + l.chapter + '</span></nav>' +
        U.pageHead(l.title, esc(l.desc), '', 'Chương ' + l.chapter + ' · ' + l.minutes + ' phút') +
        '<div class="lesson-layout">' +
          '<aside class="lesson-side">' +
            '<div class="card sticky">' +
              '<button class="btn ' + (done ? 'btn-success' : 'btn-primary') + ' btn-block" type="button" data-action="mark" aria-pressed="' + done + '">' + ic(done ? 'check-circle-2' : 'circle') + (done ? 'Đã học xong' : 'Đánh dấu đã học') + '</button>' +
              '<button class="btn btn-secondary btn-block" type="button" data-action="ask">' + ic('sparkles') + 'Hỏi gia sư AI về bài này</button>' +
              '<a class="btn btn-secondary btn-block" href="#pomodoro--lesson--' + l.id + '">' + ic('timer') + 'Học với Pomodoro</a>' +
              '<a class="btn btn-secondary btn-block" href="#recall--lesson--' + l.id + '">' + ic('layers') + 'Luyện ' + cardCount + ' flashcard</a>' +
              '<a class="btn btn-secondary btn-block" href="#quiz--start--topic-' + l.id + '">' + ic('clipboard-check') + 'Trắc nghiệm chủ đề</a>' +
              '<a class="btn btn-ghost btn-block" target="_blank" rel="noopener noreferrer" href="' + esc('https://www.perplexity.ai/search?q=' + encodeURIComponent('Tìm nguồn đáng tin cậy (cơ quan nhà nước, tổ chức giáo dục, tạp chí khoa học) giải thích chủ đề: ' + l.title + ' – ' + l.desc)) + '">' + ic('globe') + 'Tìm nguồn trên Perplexity</a>' +
            '</div>' +
          '</aside>' +
          '<article class="lesson-body card">' +
            '<div class="lesson-flags">' + U.refBadge() + '<span class="badge">' + ic('clock') + 'Thời lượng dự kiến ' + l.minutes + ' phút</span></div>' +
            l.sections.map(function (sec) { return '<section class="prose"><h2>' + esc(sec.h) + '</h2>' + sec.html + '</section>'; }).join('') +
            '<section class="prose"><h2>Thuật ngữ quan trọng</h2><dl class="terms">' + l.terms.map(function (t) { return '<div><dt>' + esc(t[0]) + '</dt><dd>' + esc(t[1]) + '</dd></div>'; }).join('') + '</dl></section>' +
            '<section class="example">' + ic('lightbulb') + '<div><h2>Ví dụ thực tiễn</h2><p>' + esc(l.example) + '</p></div></section>' +
            '<section class="example verify">' + ic('shield-check') + '<div><h2>Kiểm chứng thông tin</h2><p>' + esc(l.verify) + '</p></div></section>' +
            '<section class="prose"><h2>Nguồn tham khảo</h2>' + ((l.refs || []).length
              ? '<ul class="ref-list">' + l.refs.map(function (r) { return '<li>' + ic('link') + '<a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.label) + '</a><span class="badge">' + esc(r.lang === 'VI' ? 'Tiếng Việt' : 'Tiếng Anh') + '</span></li>'; }).join('') + '</ul><p class="muted small">Liên kết đến trang chính thức bên ngoài, đã mở kiểm tra ngày 30/11/2026.</p>'
              : '<p class="muted small">Chưa có nguồn bên ngoài đã kiểm chứng cho bài này. Dùng nút “Tìm nguồn trên Perplexity” và áp dụng CRAAP để tự đánh giá nguồn.</p>') + '</section>' +
            '<section class="prose"><h2>Câu hỏi ôn tập</h2><p class="muted small">Tự trả lời trước, sau đó mới bấm xem gợi ý đáp án.</p><ol class="qa">' +
              l.questions.map(function (q, i) {
                return '<li><p>' + esc(q.q) + '</p><details><summary>Xem gợi ý đáp án</summary><p>' + esc(q.a) + '</p></details></li>';
              }).join('') + '</ol></section>' +
            '<section class="prose"><h2>Tài liệu bài giảng</h2>' + mats + '</section>' +
            '<nav class="lesson-nav" aria-label="Chuyển bài">' +
              (prev ? '<a class="btn btn-secondary" href="#lesson--' + prev.id + '">' + ic('arrow-left') + '<span>Bài ' + prev.chapter + '</span></a>' : '<span></span>') +
              (next ? '<a class="btn btn-secondary" href="#lesson--' + next.id + '"><span>Bài ' + next.chapter + '</span>' + ic('arrow-right') + '</a>' : '') +
            '</nav>' +
          '</article>' +
        '</div>';
    },
    mount: function (root, params) {
      const l = U.lesson(params[0]);
      if (!l) return;
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (b.dataset.action === 'mark') {
          const wasDone = !!Store.get().lessonsDone[l.id];
          Store.update(function (s) { if (wasDone) delete s.lessonsDone[l.id]; else s.lessonsDone[l.id] = Date.now(); });
          if (!wasDone) {
            Store.log('lesson', 'Học xong: ' + l.title);
            Store.scheduleReview({ title: 'Ôn bài: ' + l.title, lesson: l.id, stage: 0 });
            U.toast('Đã đánh dấu học xong. Bài học đã được thêm vào lịch ôn sau 1 ngày.', 'success');
          } else U.toast('Đã bỏ đánh dấu bài học', 'info');
          App.rerender();
        }
        if (b.dataset.action === 'ask') {
          App.go('#tutor--lesson--' + l.id);
        }
      });
    }
  };
})(window.Pages);
