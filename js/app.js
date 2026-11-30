/* =========================================================================
   KHUNG ỨNG DỤNG: điều hướng, sidebar, header, tìm kiếm, giao diện sáng/tối
   ========================================================================= */
window.App = (function () {
  const D = window.ALH_DATA, esc = U.esc, ic = U.icon;

  // Một biểu tượng cố định cho mỗi chức năng
  const NAV = [
    { group: 'Học tập', items: [
      ['dashboard', 'dashboard', 'layout-dashboard', 'Tổng quan'],
      ['course', 'course', 'folder-kanban', 'Quản lý môn học'],
      ['library', 'library', 'library', 'Bài giảng và tài liệu'],
      ['tutor', 'tutor', 'sparkles', 'Gia sư AI']
    ] },
    { group: 'Phương pháp học', items: [
      ['pomodoro', 'pomodoro', 'timer', 'Pomodoro'],
      ['recall', 'recall', 'layers', 'Active Recall'],
      ['spaced', 'spaced', 'repeat', 'Spaced Repetition'],
      ['socratic', 'socratic', 'messages-square', 'Socratic']
    ] },
    { group: 'Đánh giá & công cụ', items: [
      ['quiz', 'quiz', 'clipboard-check', 'Bài tập và kiểm tra'],
      ['tools', 'tools', 'wrench', 'Công cụ AI'],
      ['progress', 'progress', 'chart-line', 'Tiến độ học tập']
    ] },
    { group: 'Khác', items: [
      ['feedback', 'feedback', 'message-square-heart', 'Phản hồi và góp ý'],
      ['settings', 'preferences', 'settings', 'Cài đặt giao diện']
    ] }
  ];
  const ALL = [];
  NAV.forEach(function (g) { g.items.forEach(function (i) { ALL.push(i); }); });

  const $ = function (id) { return document.getElementById(id); };
  const app = $('app'), view = $('view');
  let current = null, currentName = '', firstRender = true;
  const mqDesktop = window.matchMedia('(min-width: 1024px)');
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------- Điều hướng ---------------- */
  // Đường dẫn dạng "#trang" hoặc "#trang--khoa--giatri" (chỉ chữ, số, gạch ngang)
  // Ví dụ: #lesson--l3 · #recall--lesson--l5 · #quiz--start--topic-l2
  const ALIAS = { '': 'dashboard', preferences: 'settings' };
  function parse() {
    const parts = location.hash.replace(/^#\/?/, '').split('--');
    let name = parts[0];
    if (ALIAS[name] !== undefined) name = ALIAS[name];
    if (name === 'settings' && parts[0] !== 'preferences') name = 'notfound';
    const params = [], query = {};
    if (name === 'lesson') params.push(parts[1] || '');
    else for (let i = 1; i + 1 < parts.length; i += 2) query[parts[i]] = parts[i + 1];
    if (!window.Pages[name]) name = 'notfound';
    return { name: name, params: params, query: query };
  }

  window.Pages.notfound = {
    title: 'Không tìm thấy trang',
    render: function () { return U.pageHead('Không tìm thấy trang', '') + U.empty('map-pin-off', 'Trang bạn tìm không tồn tại', 'Có thể đường dẫn đã bị gõ sai.', '<a class="btn btn-primary" href="#dashboard">Về Tổng quan</a>'); },
    mount: function () {}
  };

  function tutorURL() {
    const configured = Store.getLink('customGpt');
    if (configured) {
      try {
        const u = new URL(configured);
        if (u.protocol === 'https:' && u.hostname === 'chatgpt.com' && u.pathname.startsWith('/g/')) return u.href;
      } catch (e) {}
    }
    return window.ALH_CONFIG.fallbackLinks.customGpt;
  }
  function wireTutorLinks(scope) {
    scope.querySelectorAll('a[href="#tutor"]').forEach(function (a) {
      a.href = tutorURL();
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.dataset.tutorDirect = 'true';
      a.title = 'Mở gia sư AI trên ChatGPT (thẻ mới)';
    });
  }
  function render(isRerender, cb) {
    if (location.hash === '#tutor') {
      location.replace(tutorURL());
      return;
    }
    const r = parse();
    const page = window.Pages[r.name];
    if (current && current.unmount) { try { current.unmount(); } catch (e) {} }
    const scrollY = window.scrollY;
    const el = document.createElement('div');
    el.className = 'page' + (isRerender || reduceMotion.matches ? '' : ' enter');
    try {
      el.innerHTML = page.render(r.params, r.query);
    } catch (err) {
      console.error(err);
      el.innerHTML = U.pageHead('Đã xảy ra lỗi', '') + U.notice('danger', 'Không hiển thị được trang này. Hãy tải lại trang. Chi tiết: ' + esc(err.message));
    }
    view.replaceChildren(el);
    current = page; currentName = r.name;
    U.refreshIcons();
    try { page.mount(el, r.params, r.query); } catch (err) { console.error(err); }
    document.title = (page.title && r.name !== 'dashboard' ? page.title + ' · ' : '') + 'Marketing Learning Hub';
    markNav(r.name === 'lesson' ? 'library' : r.name);
    updateHeader();
    wireTutorLinks(document);
    if (isRerender) window.scrollTo(0, scrollY);
    else {
      window.scrollTo(0, 0);
      const h1 = el.querySelector('h1');
      // Lần tải đầu tiên giữ thứ tự Tab tự nhiên (link "Bỏ qua", tìm kiếm, menu); chỉ chuyển tiêu điểm khi đổi trang
      if (h1 && !firstRender && document.activeElement !== $('searchInput')) h1.focus({ preventScroll: true });
      firstRender = false;
    }
    if (cb) cb(el);
  }

  function markNav(name) {
    document.querySelectorAll('.nav-link[data-page]').forEach(function (a) {
      const on = a.dataset.page === name;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function buildNav() {
    const due = U.stats().dueReviews.length;
    $('nav').innerHTML = NAV.map(function (g) {
      return '<div class="nav-group"><p class="nav-group-title">' + g.group + '</p><ul>' + g.items.map(function (i) {
        const badge = i[0] === 'spaced' && due ? '<span class="nav-badge" aria-label="' + due + ' mục đến hạn">' + due + '</span>' : '';
        return '<li><a class="nav-link" href="#' + i[1] + '" data-page="' + i[0] + '" title="' + i[3] + '">' + ic(i[2]) + '<span class="nav-label">' + i[3] + '</span>' + badge + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');
    wireTutorLinks($('nav'));
  }

  function go(hash) {
    if (location.hash === hash) render(false); else location.hash = hash;
  }

  /* ---------------- Header ---------------- */
  function updateHeader() {
    const s = Store.get();
    const name = s.settings.name;
    $('avatarText').textContent = name ? name.trim().charAt(0).toUpperCase() : 'SV';
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const tb = $('themeBtn');
    tb.setAttribute('aria-label', dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    tb.title = tb.getAttribute('aria-label');
    tb.innerHTML = ic(dark ? 'sun' : 'moon');
    buildNav();
    markNav(currentName === 'lesson' ? 'library' : currentName);
    U.refreshIcons();
  }

  /* ---------------- Giao diện sáng / tối ---------------- */
  function applyTheme() {
    const pref = Store.get().settings.theme;
    const dark = pref === 'dark' || (pref === 'system' && mqDark.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#0A101F' : '#0F172A');
    updateHeader();
    if (currentName === 'progress') render(true);  // vẽ lại biểu đồ theo màu mới
  }

  /* ---------------- Sidebar ---------------- */
  function applySidebar() {
    const collapsed = !!Store.get().settings.sidebarCollapsed;
    app.classList.toggle('collapsed', collapsed);
    const b = $('collapseBtn');
    b.setAttribute('aria-pressed', collapsed);
    b.setAttribute('aria-label', collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng');
    b.innerHTML = ic(collapsed ? 'panel-left-open' : 'panel-left-close') + '<span class="nav-label">' + (collapsed ? 'Mở rộng' : 'Thu gọn') + '</span>';
    U.refreshIcons();
  }
  function openDrawer() {
    app.classList.add('nav-open'); $('scrim').hidden = false;
    $('menuBtn').setAttribute('aria-expanded', 'true');
    document.querySelector('.main-col').inert = true;
    const first = document.querySelector('.sidebar .nav-link.active') || document.querySelector('.sidebar .nav-link');
    setTimeout(function () { if (first) first.focus(); }, 50);
  }
  function closeDrawer(restore) {
    if (!app.classList.contains('nav-open')) return;
    app.classList.remove('nav-open'); $('scrim').hidden = true;
    $('menuBtn').setAttribute('aria-expanded', 'false');
    document.querySelector('.main-col').inert = false;
    if (restore) $('menuBtn').focus();
  }

  /* ---------------- Tìm kiếm ---------------- */
  let index = null, sel = -1, results = [];
  function buildIndex() {
    index = [];
    ALL.forEach(function (i) { index.push({ type: 'Trang', icon: i[2], title: i[3], text: i[3], href: '#' + i[1] }); });
    D.lessons.forEach(function (l) {
      index.push({ type: 'Bài học', icon: 'book-open', title: 'Bài ' + l.chapter + '. ' + l.title, sub: l.desc, text: l.title + ' ' + l.desc + ' ' + l.sections.map(function (s) { return s.h + ' ' + s.html.replace(/<[^>]+>/g, ' '); }).join(' ') + ' ' + l.terms.map(function (t) { return t.join(' '); }).join(' '), href: '#lesson--' + l.id });
    });
    D.flashcards.forEach(function (f) { index.push({ type: 'Flashcard', icon: 'layers', title: f.q, sub: U.lessonTitle(f.lesson), text: f.q + ' ' + f.a, href: '#recall--card--' + f.id }); });
    D.tools.forEach(function (t) { index.push({ type: 'Công cụ AI', icon: t.icon, title: t.name, sub: t.desc, text: t.name + ' ' + t.desc + ' ' + t.features.join(' '), href: '#tools' }); });
    D.socratic.forEach(function (s) { index.push({ type: 'Socratic', icon: 'messages-square', title: s.title, sub: s.prompt, text: s.title + ' ' + s.prompt, href: '#socratic' }); });
    D.tutorModes.forEach(function (m) { index.push({ type: 'Gia sư AI', icon: m.icon, title: m.title, sub: m.desc, text: m.title + ' ' + m.desc, href: '#tutor' }); });
    index.forEach(function (x) { x.n = U.normalize(x.text); x.nt = U.normalize(x.title); });
  }
  function doSearch(q) {
    if (!index) buildIndex();
    const nq = U.normalize(q);
    const box = $('searchResults'), input = $('searchInput');
    if (!nq) { box.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    const terms = nq.split(' ');
    results = index.filter(function (x) { return terms.every(function (t) { return x.n.indexOf(t) > -1; }); })
      .sort(function (a, b) { return (b.nt.indexOf(nq) > -1) - (a.nt.indexOf(nq) > -1); }).slice(0, 8);
    sel = results.length ? 0 : -1;
    box.innerHTML = results.length ? results.map(function (r, i) {
      return '<a role="option" id="sr-' + i + '" class="sr-item' + (i === sel ? ' active' : '') + '" href="' + r.href + '" aria-selected="' + (i === sel) + '">' + ic(r.icon) +
        '<span><strong>' + esc(r.title) + '</strong>' + (r.sub ? '<small>' + esc(r.sub) + '</small>' : '') + '</span><em>' + r.type + '</em></a>';
    }).join('') : '<p class="sr-empty">Không tìm thấy kết quả cho “' + esc(q) + '”</p>';
    box.hidden = false; input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-activedescendant', sel > -1 ? 'sr-0' : '');
    wireTutorLinks(box);
    U.refreshIcons();
  }
  function closeSearch() {
    $('searchResults').hidden = true; $('searchInput').setAttribute('aria-expanded', 'false');
    document.querySelector('.header').classList.remove('search-open');
    $('searchToggle').setAttribute('aria-expanded', 'false');
  }
  function moveSel(d) {
    if (!results.length) return;
    sel = (sel + d + results.length) % results.length;
    document.querySelectorAll('.sr-item').forEach(function (a, i) { a.classList.toggle('active', i === sel); a.setAttribute('aria-selected', i === sel); });
    $('searchInput').setAttribute('aria-activedescendant', 'sr-' + sel);
    const el = $('sr-' + sel); if (el) el.scrollIntoView({ block: 'nearest' });
  }

  /* ---------------- Bộ đếm Pomodoro toàn cục ---------------- */
  function tick() {
    Pomo.tick();
    const chip = $('pomoChip');
    const on = Pomo.running() || Pomo.paused();
    chip.hidden = !on || currentName === 'pomodoro';
    if (on) {
      const t = Pomo.fmt(Pomo.remaining());
      $('pomoChipTime').textContent = t + (Pomo.paused() ? ' (dừng)' : '');
      chip.classList.toggle('break', Pomo.mode() !== 'focus');
    }
    const base = (current && current.title && currentName !== 'dashboard' ? current.title + ' · ' : '') + 'Marketing Learning Hub';
    document.title = Pomo.running() ? Pomo.fmt(Pomo.remaining()) + ' · ' + (Pomo.mode() === 'focus' ? 'Tập trung' : 'Nghỉ') + ' – ' + base : base;
    if (currentName === 'pomodoro' && current.update) current.update();
  }

  /* ---------------- Tiện ích công khai ---------------- */
  function notConfigured(label) {
    U.modal({
      title: label + ' chưa được cấu hình',
      html: '<p>Đường dẫn <strong>' + esc(label) + '</strong> chưa được thêm vào website.</p><ul class="dot-list"><li><strong>Giảng viên / nhóm phát triển:</strong> điền đường dẫn vào tệp <code>js/config.js</code> trước khi xuất bản để mọi sinh viên dùng chung.</li><li><strong>Sinh viên:</strong> nếu được cung cấp đường dẫn, dán vào trang Cài đặt → Liên kết (chỉ lưu trên trình duyệt của bạn).</li></ul>',
      actions: [{ label: 'Đóng', cls: 'btn-secondary', value: null }, { label: 'Mở Cài đặt liên kết', cls: 'btn-primary', value: 'go' }]
    }).then(function (v) { if (v === 'go') go('#preferences'); });
  }
  // Hiện nội dung để sao chép (luôn dùng được) kèm nút tải tệp (có thể bị chặn khi website
  // được nhúng trong khung bảo mật, ví dụ bản xuất bản dạng Artifact).
  function download(name, text, mime) {
    U.modal({
      title: 'Xuất ' + name,
      html: '<p class="small">Sao chép nội dung dưới đây và lưu thành tệp <code>' + esc(name) + '</code>. Nếu trình duyệt cho phép, bạn cũng có thể bấm “Tải tệp”.</p>' +
        '<label for="exportText" class="sr-only">Nội dung xuất</label><textarea id="exportText" class="input mono" rows="8" readonly>' + esc(text) + '</textarea>',
      actions: [{ label: 'Tải tệp', cls: 'btn-secondary', value: 'dl' }, { label: 'Sao chép', cls: 'btn-primary', value: 'copy' }],
      onOpen: function (dlg) { const t = dlg.querySelector('#exportText'); t.addEventListener('focus', function () { t.select(); }); }
    }).then(function (v) {
      if (v === 'copy') U.copy(text).then(function (ok) { U.toast(ok ? 'Đã sao chép nội dung' : 'Không sao chép được – hãy chọn và sao chép thủ công', ok ? 'success' : 'error'); });
      if (v === 'dl') {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([text], { type: mime })); a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      }
    });
  }

  /* ---------------- Khởi động ---------------- */
  function renderAuthors() {
    const list = window.ALH_CONFIG.authors || [];
    const el = $('footerAuthors');
    if (!list.length) { el.hidden = true; return; }
    el.innerHTML = '<strong>Sinh viên thực hiện:</strong> ' + list.map(function (a) { return esc(a.name) + (a.id ? ' – ' + esc(a.id) : ''); }).join(' · ');
  }

  function init() {
    renderAuthors();
    buildNav();
    applySidebar();
    applyTheme();

    window.addEventListener('hashchange', function () { closeDrawer(false); closeSearch(); render(false); });

    $('menuBtn').addEventListener('click', function () { app.classList.contains('nav-open') ? closeDrawer(true) : openDrawer(); });
    $('sidebarClose').addEventListener('click', function () { closeDrawer(true); });
    $('scrim').addEventListener('click', function () { closeDrawer(true); });
    $('collapseBtn').addEventListener('click', function () {
      Store.update(function (s) { s.settings.sidebarCollapsed = !s.settings.sidebarCollapsed; });
      applySidebar();
    });
    $('nav').addEventListener('click', function (e) {
      const a = e.target.closest('.nav-link');
      if (a && a.getAttribute('href') === location.hash) { closeDrawer(false); render(false); }
      else if (a && !location.hash && a.getAttribute('href') === '#dashboard') { closeDrawer(false); }
    });
    mqDesktop.addEventListener('change', function () { closeDrawer(false); });
    mqDark.addEventListener('change', function () { if (Store.get().settings.theme === 'system') applyTheme(); });

    $('themeBtn').addEventListener('click', function () {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      Store.update(function (s) { s.settings.theme = dark ? 'light' : 'dark'; });
      applyTheme();
    });

    const input = $('searchInput');
    input.addEventListener('input', function () { doSearch(input.value); });
    input.addEventListener('focus', function () { if (input.value) doSearch(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); if (results[sel]) { const h = results[sel].href; input.value = ''; closeSearch(); input.blur(); go(h); } }
      else if (e.key === 'Escape') { input.value = ''; closeSearch(); }
    });
    $('searchResults').addEventListener('click', function () { input.value = ''; closeSearch(); });
    $('searchToggle').addEventListener('click', function () {
      const h = document.querySelector('.header'), open = !h.classList.contains('search-open');
      h.classList.toggle('search-open', open);
      $('searchToggle').setAttribute('aria-expanded', open);
      if (open) input.focus(); else closeSearch();
    });
    document.addEventListener('click', function (e) {
      const tutorLink = e.target.closest('a[data-tutor-direct]');
      if (tutorLink) {
        closeDrawer(false);
        if (tutorURL() === window.ALH_CONFIG.fallbackLinks.customGpt) {
          U.copy(window.ALH_CONFIG.tutorWelcome).then(function (ok) {
            if (ok) U.toast('Nếu ChatGPT chưa hiện hướng dẫn, dán câu lệnh đã sao chép (Ctrl+V).', 'success');
          }).catch(function () {});
        }
      }
      if (!e.target.closest('#search') && !e.target.closest('#searchToggle')) { $('searchResults').hidden = true; input.setAttribute('aria-expanded', 'false'); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && app.classList.contains('nav-open')) closeDrawer(true);
      if (e.key === '/' && !e.target.closest('input, textarea, select, [contenteditable]') && !document.getElementById('modal').open) {
        e.preventDefault();
        if (window.innerWidth < 640) { document.querySelector('.header').classList.add('search-open'); $('searchToggle').setAttribute('aria-expanded', 'true'); }
        input.focus();
      }
    });

    // Link "Bỏ qua, đến nội dung chính": chuyển tiêu điểm vào vùng nội dung mà không đổi đường dẫn trang
    document.querySelector('.skip-link').addEventListener('click', function (e) {
      e.preventDefault();
      const main = $('main');
      const h1 = main.querySelector('h1');
      (h1 || main).focus();
    });

    // Nút chưa cấu hình liên kết (dùng chung mọi trang)
    view.addEventListener('click', function (e) {
      const b = e.target.closest('[data-action="not-configured"]');
      if (b) notConfigured(b.dataset.key);
    });

    // Hoàn tất phiên Pomodoro đã hết giờ khi trang bị đóng
    Pomo.tick();
    render(false);
    setInterval(tick, 500);
    tick();
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    go: go,
    rerender: function (cb) { render(true, cb); },
    tick: tick,
    applyTheme: applyTheme, applySidebar: applySidebar, updateHeader: updateHeader,
    notConfigured: notConfigured, download: download
  };
})();
