/* =========================================================================
   TRANG: Gia sư AI · Pomodoro · Active Recall · Spaced Repetition · Socratic
   ========================================================================= */
window.Pages = window.Pages || {};
(function (P) {
  const D = window.ALH_DATA, esc = U.esc, ic = U.icon;

  function lessonOptions(selected, emptyLabel) {
    return '<option value="">' + esc(emptyLabel || 'Tất cả bài học') + '</option>' + D.lessons.map(function (l) {
      return '<option value="' + l.id + '"' + (selected === l.id ? ' selected' : '') + '>Bài ' + l.chapter + '. ' + esc(l.title) + '</option>';
    }).join('');
  }

  /* ================================================================== */
  /* TRANG 4: GIA SƯ AI                                                  */
  /* ================================================================== */
  const tutor = { mode: 'explain', lesson: '', input: '' };

  function buildPrompt() {
    const m = D.tutorModes.find(function (x) { return x.id === tutor.mode; });
    let input = tutor.input.trim() || '[Nhập câu hỏi hoặc nội dung của bạn]';
    let p = m.template.replace('{input}', input);
    if (tutor.lesson) {
      const l = U.lesson(tutor.lesson);
      p += '\n\nBối cảnh: tôi đang học bài "' + l.title + '" (chương ' + l.chapter + ') – ' + l.desc;
    }
    return p;
  }

  function chatBtn(gpt) {
    return gpt
      ? '<a class="btn btn-primary" data-action="chat" href="' + esc(gpt) + '" target="_blank" rel="noopener noreferrer">' + ic('message-circle') + 'Trò chuyện với gia sư AI</a>'
      : '<button class="btn btn-primary" type="button" data-action="chat">' + ic('message-circle') + 'Trò chuyện với gia sư AI</button>';
  }
  P.tutor = {
    title: 'Gia sư AI',
    render: function (params, query) {
      if (query.lesson && U.lesson(query.lesson)) tutor.lesson = query.lesson;
      const gpt = Store.getLink('customGpt') || window.ALH_CONFIG.fallbackLinks.customGpt;
      const recent = Store.get().tutorLog.slice(0, 5);
      return U.pageHead('Gia sư AI – AI Tutor', 'Trợ lý học tập chuyên môn Marketing, chạy trên ChatGPT.',
          chatBtn(gpt), 'ChatGPT') +
        (gpt ? U.notice('info', 'Bấm “Trò chuyện với gia sư AI” để mở ChatGPT ở thẻ mới. Câu lệnh đã soạn sẽ được điền sẵn khi ChatGPT hỗ trợ; nếu chưa hiện, hãy dán bằng Ctrl+V và gửi.')
             : U.notice('warn', '<strong>Chưa có gia sư Custom GPT riêng cho môn Marketing.</strong> Thêm đường dẫn trong <a href="#preferences">Cài đặt giao diện → Liên kết</a> hoặc tệp <code>js/config.js</code>. Bạn vẫn có thể soạn câu lệnh Marketing và mở bằng ChatGPT thông thường qua nút bên dưới.')) +
        '<div class="tutor-layout">' +
          '<section class="card tutor-main">' +
            '<div class="tutor-hello"><span class="tutor-avatar" aria-hidden="true">' + ic('bot') + '</span><div><h2>Xin chào! Hôm nay bạn cần hỗ trợ gì?</h2><p class="muted">Chọn chế độ học, nhập câu hỏi – website sẽ soạn sẵn câu lệnh tốt cho gia sư AI.</p></div></div>' +
            '<h3 class="label-h" id="modeLabel">1. Chọn chế độ học tập</h3>' +
            '<div class="mode-grid" role="radiogroup" aria-labelledby="modeLabel">' + D.tutorModes.map(function (m) {
              const on = m.id === tutor.mode;
              return '<button type="button" role="radio" aria-checked="' + on + '" class="mode' + (on ? ' active' : '') + '" data-action="mode" data-id="' + m.id + '" tabindex="' + (on ? 0 : -1) + '">' + ic(m.icon) + '<span><strong>' + esc(m.title) + '</strong><small>' + esc(m.desc) + '</small></span></button>';
            }).join('') + '</div>' +
            '<h3 class="label-h">2. Nhập câu hỏi hoặc nội dung</h3>' +
            '<div class="field-row"><div class="field grow"><label for="tutorLesson">Bài học liên quan (tùy chọn)</label><select id="tutorLesson" class="input">' + lessonOptions(tutor.lesson, 'Không chọn bài học') + '</select></div></div>' +
            '<div class="field"><label for="tutorInput" class="sr-only">Câu hỏi hoặc nội dung</label><textarea id="tutorInput" class="input" rows="4" maxlength="4000" placeholder="' + esc(D.tutorModes.find(function (x) { return x.id === tutor.mode; }).placeholder) + '">' + esc(tutor.input) + '</textarea></div>' +
            '<div class="chips" aria-label="Câu hỏi gợi ý">' + D.tutorSuggestions.map(function (q, i) { return '<button type="button" class="chip" data-action="suggest" data-i="' + i + '">' + esc(q) + '</button>'; }).join('') + '</div>' +
            '<h3 class="label-h">3. Câu lệnh sẽ gửi cho gia sư AI</h3>' +
            '<pre class="prompt-preview" id="promptPreview" tabindex="0" aria-live="polite"></pre>' +
            '<div class="btn-row">' +
              chatBtn(gpt) +
              '<button class="btn btn-secondary" type="button" data-action="copy">' + ic('copy') + 'Sao chép câu lệnh</button>' +
              '<a class="btn btn-ghost" id="gptLink" data-action="chatgpt" href="' + esc(window.ALH_CONFIG.tools.chatgpt) + '" target="_blank" rel="noopener noreferrer">' + ic('external-link') + 'Mở bằng ChatGPT thường</a>' +
            '</div>' +
            '<p class="muted small">Không nhập thông tin cá nhân, mật khẩu hoặc dữ liệu nhạy cảm vào câu lệnh. Hãy kiểm chứng câu trả lời quan trọng bằng tài liệu gốc.</p>' +
          '</section>' +
          '<aside class="tutor-side">' +
            '<section class="card"><h2 class="card-title">' + ic('info') + 'Gia sư AI có thể giúp</h2><ul class="dot-list">' +
              '<li>Giải thích khái niệm bằng ví dụ đời thường</li><li>Tóm tắt bài, tạo flashcard</li><li>Hướng dẫn giải bài từng bước – không giải hộ</li><li>Luyện Socratic, ôn thi, góp ý prompt</li><li>Lập kế hoạch kiểm chứng thông tin</li></ul></section>' +
            '<section class="card"><h2 class="card-title">' + ic('history') + 'Câu lệnh gần đây</h2>' +
              (recent.length ? '<ul class="recent">' + recent.map(function (r, i) {
                return '<li><span><strong>' + esc((D.tutorModes.find(function (m) { return m.id === r.mode; }) || {}).title || '') + '</strong><small>' + esc(r.text.slice(0, 70)) + (r.text.length > 70 ? '…' : '') + '</small></span><button class="icon-btn sm" type="button" data-action="reuse" data-i="' + i + '" aria-label="Dùng lại câu lệnh này">' + ic('rotate-ccw') + '</button></li>';
              }).join('') + '</ul>' : '<p class="muted small">Chưa có. Các câu lệnh bạn gửi sẽ được lưu ở đây (chỉ trên trình duyệt này).</p>') +
            '</section>' +
          '</aside>' +
        '</div>';
    },
    mount: function (root) {
      const pre = root.querySelector('#promptPreview'), input = root.querySelector('#tutorInput');
      const gptLink = root.querySelector('#gptLink');
      function sync() {
        pre.textContent = buildPrompt();
        gptLink.href = window.ALH_CONFIG.tools.chatgpt + '?q=' + encodeURIComponent(buildPrompt());
        const configured = Store.getLink('customGpt');
        const defaultLink = tutor.input.trim() ? window.ALH_CONFIG.tools.chatgpt + '?q=' + encodeURIComponent(window.ALH_CONFIG.tutorWelcome + '\n\nYêu cầu học tập hiện tại: ' + buildPrompt()) : window.ALH_CONFIG.fallbackLinks.customGpt;
        root.querySelectorAll('a[data-action="chat"]').forEach(function (a) { a.href = configured || defaultLink; });
      }
      sync();
      input.addEventListener('input', function () { tutor.input = input.value; sync(); });
      root.querySelector('#tutorLesson').addEventListener('change', function (e) { tutor.lesson = e.target.value; sync(); });

      function record() {
        if (!tutor.input.trim()) return;
        Store.update(function (s) { s.tutorLog.unshift({ t: Date.now(), mode: tutor.mode, text: tutor.input.trim(), lesson: tutor.lesson }); if (s.tutorLog.length > 30) s.tutorLog.length = 30; });
        Store.log('tutor', 'Gửi câu hỏi tới gia sư AI');
      }
      function needInput() {
        if (tutor.input.trim()) return false;
        U.toast('Hãy nhập câu hỏi hoặc nội dung trước', 'error'); input.focus(); return true;
      }
      root.addEventListener('keydown', function (e) {
        const r = e.target.closest('[role="radio"]');
        if (!r || ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key) === -1) return;
        e.preventDefault();
        const all = Array.prototype.slice.call(root.querySelectorAll('[role="radio"]'));
        let i = all.indexOf(r) + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1);
        i = (i + all.length) % all.length;
        all[i].click(); all[i].focus();
      });
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'mode') {
          tutor.mode = b.dataset.id;
          root.querySelectorAll('[role="radio"]').forEach(function (x) { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
          input.placeholder = D.tutorModes.find(function (x) { return x.id === tutor.mode; }).placeholder;
          sync();
        }
        if (a === 'suggest') { tutor.input = D.tutorSuggestions[Number(b.dataset.i)]; input.value = tutor.input; sync(); input.focus(); }
        if (a === 'reuse') {
          const r = Store.get().tutorLog[Number(b.dataset.i)];
          tutor.mode = r.mode; tutor.input = r.text; tutor.lesson = r.lesson || '';
          App.rerender();
        }
        if (a === 'copy') {
          if (needInput()) return;
          U.copy(buildPrompt()).then(function (ok) { U.toast(ok ? 'Đã sao chép câu lệnh' : 'Không sao chép được – hãy chọn và sao chép thủ công', ok ? 'success' : 'error'); });
        }
        // Liên kết thật (<a target="_blank">): sao chép câu lệnh rồi để trình duyệt mở thẻ mới
        if (a === 'chat') {
          if (b.tagName !== 'A') { App.notConfigured('Gia sư AI trên ChatGPT'); return; }
          const prompt = tutor.input.trim() ? buildPrompt() : window.ALH_CONFIG.tutorWelcome;
          U.copy(prompt).then(function(ok) { if (ok) U.toast('Nếu cần, dán câu lệnh vào ChatGPT (Ctrl+V).', 'success'); });
          record();
        }
        if (a === 'chatgpt') {
          if (needInput()) { e.preventDefault(); return; }
          U.copy(buildPrompt());
          record();
        }
      });
    }
  };

  /* ================================================================== */
  /* POMODORO – bộ đếm toàn cục (chạy tiếp khi chuyển trang hoặc tải lại) */
  /* ================================================================== */
  const MODES = { focus: 'Tập trung', short: 'Nghỉ ngắn', long: 'Nghỉ dài' };
  window.Pomo = {
    mode: function () { return Store.get().pomo.mode || 'focus'; },
    duration: function (m) { const st = Store.get().pomo.settings; return (st[m || this.mode()] || 25) * 60; },
    timer: function () { return Store.get().pomo.timer; },
    running: function () { const t = this.timer(); return !!(t && t.endAt); },
    paused: function () { const t = this.timer(); return !!(t && !t.endAt && t.remaining != null); },
    remaining: function () {
      const t = this.timer();
      if (!t) return this.duration();
      if (t.endAt) return Math.max(0, Math.round((t.endAt - Date.now()) / 1000));
      return t.remaining;
    },
    start: function () {
      U.unlockAudio();
      Store.update(function (s) {
        const t = s.pomo.timer;
        if (t && t.endAt) return;
        if (t && t.remaining != null) { t.endAt = Date.now() + t.remaining * 1000; t.remaining = null; }
        else s.pomo.timer = { mode: s.pomo.mode || 'focus', total: Pomo.duration(), endAt: Date.now() + Pomo.duration() * 1000, startedAt: Date.now(), remaining: null };
      });
    },
    pause: function () {
      Store.update(function (s) { const t = s.pomo.timer; if (t && t.endAt) { t.remaining = Math.max(0, Math.round((t.endAt - Date.now()) / 1000)); t.endAt = null; } });
    },
    reset: function () { Store.update(function (s) { s.pomo.timer = null; }); },
    setMode: function (m) { Store.update(function (s) { s.pomo.mode = m; s.pomo.timer = null; }); },
    tick: function () {
      const t = this.timer();
      if (t && t.endAt && Date.now() >= t.endAt) this.complete(true);
    },
    complete: function (natural) {
      const s = Store.get(), t = s.pomo.timer, mode = (t && t.mode) || this.mode();
      let suggest = false;
      Store.update(function (st) {
        if (mode === 'focus' && natural && t) {
          st.pomo.sessions.push({ mode: 'focus', minutes: Math.round(t.total / 60), start: t.startedAt, end: Date.now(), lesson: st.pomo.lesson || '', note: st.pomo.note || '' });
          st.pomo.cycle = (st.pomo.cycle || 0) + 1;
          st.pomo.mode = st.pomo.cycle % (st.pomo.settings.every || 4) === 0 ? 'long' : 'short';
          suggest = true;
        } else if (mode !== 'focus') {
          if (natural && t) st.pomo.sessions.push({ mode: mode, minutes: Math.round(t.total / 60), start: t.startedAt, end: Date.now() });
          st.pomo.mode = 'focus';
        }
        st.pomo.timer = null;
      });
      if (natural && s.pomo.settings.sound) U.beep();
      if (suggest) {
        const lessonId = Store.get().pomo.lesson;
        Store.log('pomodoro', 'Hoàn thành phiên tập trung ' + Math.round(t.total / 60) + ' phút' + (lessonId ? ' – ' + U.lesson(lessonId).title : ''));
        App.rerender();
        U.modal({
          title: 'Hoàn thành phiên tập trung!',
          html: '<p>Bạn vừa tập trung ' + Math.round(t.total / 60) + ' phút. Hãy nghỉ ' + (Store.get().pomo.mode === 'long' ? 'dài' : 'ngắn') + ' một chút.</p><p><strong>Gợi ý:</strong> kiểm tra ngay kiến thức vừa học bằng <strong>Active Recall</strong> – tự nhớ lại trước khi xem đáp án giúp ghi nhớ lâu hơn.</p>',
          actions: [{ label: 'Bắt đầu nghỉ', cls: 'btn-secondary', value: 'break' }, { label: 'Sang Active Recall', cls: 'btn-primary', icon: 'layers', value: 'recall' }]
        }).then(function (v) {
          if (v === 'recall') App.go('#recall' + (lessonId ? '--lesson--' + lessonId : ''));
          if (v === 'break') { Pomo.start(); App.rerender(); }
        });
      } else if (natural) {
        App.rerender();
        U.toast('Hết giờ nghỉ – sẵn sàng cho phiên tập trung mới!', 'info');
      } else App.rerender();
    },
    fmt: function (sec) { return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
  };

  /* TRANG 5: POMODORO */
  P.pomodoro = {
    title: 'Pomodoro',
    render: function (params, query) {
      const s = Store.get(), st = s.pomo.settings, mode = Pomo.mode();
      if (query.lesson && U.lesson(query.lesson) && s.pomo.lesson !== query.lesson) Store.update(function (x) { x.pomo.lesson = query.lesson; });
      const today = Store.todayISO();
      const focus = s.pomo.sessions.filter(function (x) { return x.mode === 'focus'; });
      const todayF = focus.filter(function (x) { return Store.isoOf(new Date(x.end)) === today; });
      const sum = function (arr) { return arr.reduce(function (a, x) { return a + x.minutes; }, 0); };
      const recent = focus.slice(-6).reverse();
      const R = 130, C = 2 * Math.PI * R;

      return U.pageHead('Pomodoro – Không gian tập trung', 'Tập trung trọn vẹn, nghỉ đúng lúc. Đồng hồ vẫn chạy khi bạn chuyển sang trang khác.', '', 'Phương pháp học') +
        '<div class="pomo-layout">' +
          '<section class="card pomo-main" aria-label="Đồng hồ Pomodoro">' +
            '<div class="seg pomo-tabs" role="group" aria-label="Chọn loại phiên">' + Object.keys(MODES).map(function (k) {
              return '<button type="button" class="seg-btn' + (mode === k ? ' active' : '') + '" aria-pressed="' + (mode === k) + '" data-action="mode" data-m="' + k + '">' + MODES[k] + ' <span class="count">' + st[k] + '′</span></button>';
            }).join('') + '</div>' +
            '<div class="ring-wrap mode-' + mode + '">' +
              '<svg class="ring" viewBox="0 0 300 300" aria-hidden="true"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs>' +
                '<circle cx="150" cy="150" r="' + R + '" class="ring-bg"/><circle cx="150" cy="150" r="' + R + '" class="ring-fg" id="ringFg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="0"/></svg>' +
              '<div class="ring-center"><span class="ring-mode" id="ringMode">' + MODES[mode] + '</span><span class="ring-time" id="ringTime" role="timer" aria-live="off">' + Pomo.fmt(Pomo.remaining()) + '</span><span class="ring-state" id="ringState"></span></div>' +
            '</div>' +
            '<div class="btn-row center">' +
              '<button class="btn btn-primary btn-lg" type="button" data-action="toggle" id="pomoToggle"></button>' +
              '<button class="btn btn-secondary btn-lg" type="button" data-action="reset">' + ic('rotate-ccw') + 'Đặt lại</button>' +
              '<button class="btn btn-ghost btn-lg" type="button" data-action="skip">' + ic('skip-forward') + 'Bỏ qua</button>' +
            '</div>' +
            '<p class="muted small center">Phím tắt: <kbd>Space</kbd> bắt đầu / tạm dừng · <kbd>R</kbd> đặt lại</p>' +
            '<div class="pomo-task">' +
              '<div class="field"><label for="pomoLesson">Nội dung môn học của phiên này</label><select id="pomoLesson" class="input">' + lessonOptions(s.pomo.lesson, 'Chưa chọn bài học') + '</select></div>' +
              '<div class="field"><label for="pomoNote">Ghi chú nhiệm vụ đang thực hiện</label><input id="pomoNote" class="input" maxlength="160" placeholder="Ví dụ: Đọc mục Chiến lược STP" value="' + esc(s.pomo.note) + '"></div>' +
            '</div>' +
          '</section>' +
          '<aside class="pomo-side">' +
            '<section class="card"><h2 class="card-title">' + ic('chart-column') + 'Thống kê tập trung</h2>' +
              '<div class="mini-stats"><div><strong>' + todayF.length + '</strong><span>Phiên hôm nay</span></div><div><strong>' + U.fmtMinutes(sum(todayF)) + '</strong><span>Hôm nay</span></div>' +
              '<div><strong>' + focus.length + '</strong><span>Tổng số phiên</span></div><div><strong>' + U.fmtMinutes(sum(focus)) + '</strong><span>Tổng thời gian</span></div></div>' +
              (recent.length ? '<h3 class="side-h">Phiên gần đây</h3><ul class="recent">' + recent.map(function (x) {
                return '<li><span><strong>' + x.minutes + ' phút' + (x.lesson ? ' · Bài ' + U.lesson(x.lesson).chapter : '') + '</strong><small>' + U.fmtDateTime(x.end) + (x.note ? ' · ' + esc(x.note) : '') + '</small></span></li>';
              }).join('') + '</ul>' : '<p class="muted small">Chưa có phiên nào. Hoàn thành phiên đầu tiên để bắt đầu thống kê.</p>') +
            '</section>' +
            '<section class="card"><h2 class="card-title">' + ic('sliders-horizontal') + 'Tùy chỉnh thời gian</h2>' +
              '<form class="pomo-settings" data-form="pomo-settings">' +
                '<div class="field"><label for="psFocus">Tập trung (phút)</label><input id="psFocus" type="number" min="1" max="120" class="input" value="' + st.focus + '" required></div>' +
                '<div class="field"><label for="psShort">Nghỉ ngắn (phút)</label><input id="psShort" type="number" min="1" max="30" class="input" value="' + st.short + '" required></div>' +
                '<div class="field"><label for="psLong">Nghỉ dài (phút)</label><input id="psLong" type="number" min="1" max="60" class="input" value="' + st.long + '" required></div>' +
                '<div class="field"><label for="psEvery">Nghỉ dài sau mỗi</label><select id="psEvery" class="input">' + [2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '"' + (st.every === n ? ' selected' : '') + '>' + n + ' phiên</option>'; }).join('') + '</select></div>' +
                '<label class="check full"><input type="checkbox" id="psSound"' + (st.sound ? ' checked' : '') + '><span>Âm thanh báo khi hết phiên</span></label>' +
                '<div class="btn-row full"><button class="btn btn-secondary btn-sm" type="submit">' + ic('save') + 'Lưu</button><button class="btn btn-ghost btn-sm" type="button" data-action="defaults">Mặc định 25/5/15</button><button class="btn btn-ghost btn-sm" type="button" data-action="test-sound">' + ic('volume-2') + 'Thử âm</button></div>' +
              '</form>' +
              '<p class="muted small">Thay đổi áp dụng từ phiên tiếp theo.</p>' +
            '</section>' +
          '</aside>' +
        '</div>';
    },
    mount: function (root) {
      const fg = root.querySelector('#ringFg'), time = root.querySelector('#ringTime'), state = root.querySelector('#ringState'), toggle = root.querySelector('#pomoToggle');
      const C = 2 * Math.PI * 130;
      this.update = function () {
        const rem = Pomo.remaining(), total = (Pomo.timer() && Pomo.timer().total) || Pomo.duration();
        time.textContent = Pomo.fmt(rem);
        fg.setAttribute('stroke-dashoffset', (C * (1 - rem / total)).toFixed(1));
        const running = Pomo.running(), paused = Pomo.paused();
        state.textContent = running ? 'Đang chạy' : paused ? 'Đã tạm dừng' : 'Sẵn sàng';
        const label = running ? 'Tạm dừng' : paused ? 'Tiếp tục' : 'Bắt đầu';
        const icn = running ? 'pause' : 'play';
        if (toggle.dataset.label !== label) {
          toggle.dataset.label = label;
          toggle.innerHTML = ic(icn) + label;
          U.refreshIcons();
        }
      };
      this.update();
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'toggle') { if (Pomo.running()) Pomo.pause(); else Pomo.start(); App.tick(); }
        if (a === 'reset') { Pomo.reset(); App.tick(); }
        if (a === 'skip') {
          U.confirm('Bỏ qua phiên này?', 'Phiên hiện tại sẽ không được tính vào thống kê.', 'Bỏ qua').then(function (ok) { if (ok) Pomo.complete(false); });
        }
        if (a === 'mode') {
          if (Pomo.running() || Pomo.paused()) {
            U.confirm('Đổi loại phiên?', 'Phiên đang chạy sẽ bị hủy và không được tính.', 'Đổi phiên').then(function (ok) { if (ok) { Pomo.setMode(b.dataset.m); App.rerender(); } });
          } else { Pomo.setMode(b.dataset.m); App.rerender(); }
        }
        if (a === 'defaults') {
          Store.update(function (s) { s.pomo.settings.focus = 25; s.pomo.settings.short = 5; s.pomo.settings.long = 15; s.pomo.settings.every = 4; });
          U.toast('Đã khôi phục 25 / 5 / 15 phút', 'success'); App.rerender();
        }
        if (a === 'test-sound') { U.unlockAudio(); U.beep(); }
      });
      root.querySelector('#pomoLesson').addEventListener('change', function (e) { Store.update(function (s) { s.pomo.lesson = e.target.value; }); });
      root.querySelector('#pomoNote').addEventListener('input', function (e) { Store.update(function (s) { s.pomo.note = e.target.value; }); });
      root.querySelector('[data-form="pomo-settings"]').addEventListener('submit', function (e) {
        e.preventDefault();
        const f = e.target;
        const clamp = function (v, lo, hi) { v = Math.round(Number(v)); return isNaN(v) ? lo : Math.max(lo, Math.min(hi, v)); };
        Store.update(function (s) {
          s.pomo.settings.focus = clamp(f.querySelector('#psFocus').value, 1, 120);
          s.pomo.settings.short = clamp(f.querySelector('#psShort').value, 1, 30);
          s.pomo.settings.long = clamp(f.querySelector('#psLong').value, 1, 60);
          s.pomo.settings.every = clamp(f.querySelector('#psEvery').value, 2, 6);
          s.pomo.settings.sound = f.querySelector('#psSound').checked;
        });
        U.toast('Đã lưu cài đặt Pomodoro', 'success');
        App.rerender();
      });
      this.keys = function (e) {
        if (e.target.closest('input, textarea, select, button, a, [contenteditable]')) return;
        if (e.key === ' ') { e.preventDefault(); toggle.click(); }
        if (e.key === 'r' || e.key === 'R') { Pomo.reset(); App.tick(); }
      };
      document.addEventListener('keydown', this.keys);
    },
    unmount: function () { document.removeEventListener('keydown', this.keys); this.update = null; }
  };

  /* ================================================================== */
  /* TRANG 6: ACTIVE RECALL                                              */
  /* ================================================================== */
  const LEVELS = [
    { k: 0, label: 'Chưa nhớ', cls: 'lv0', icon: 'circle-x' },
    { k: 1, label: 'Khó nhớ', cls: 'lv1', icon: 'circle-alert' },
    { k: 2, label: 'Đã nhớ', cls: 'lv2', icon: 'circle-check' },
    { k: 3, label: 'Nhớ tốt', cls: 'lv3', icon: 'star' }
  ];
  P.LEVELS = LEVELS;
  const rc = { lesson: '', weak: false, order: null, key: '', i: 0, flipped: false };

  function deck() {
    const cards = Store.get().cards;
    return D.flashcards.filter(function (f) {
      if (rc.lesson && f.lesson !== rc.lesson) return false;
      if (rc.weak) { const c = cards[f.id]; return c && c.level <= 1; }
      return true;
    });
  }
  function ordered() {
    const list = deck();
    const key = rc.lesson + '|' + rc.weak;
    if (rc.key !== key || !rc.order) { rc.key = key; rc.order = list.map(function (f) { return f.id; }); rc.i = 0; rc.flipped = false; }
    // giữ thứ tự đã xáo, chỉ giữ những thẻ còn thuộc bộ lọc
    const ids = list.map(function (f) { return f.id; });
    rc.order = rc.order.filter(function (id) { return ids.indexOf(id) > -1; });
    ids.forEach(function (id) { if (rc.order.indexOf(id) === -1) rc.order.push(id); });
    if (rc.i >= rc.order.length) rc.i = Math.max(0, rc.order.length - 1);
    return rc.order.map(function (id) { return D.flashcards.find(function (f) { return f.id === id; }); });
  }

  P.recall = {
    title: 'Active Recall',
    render: function (params, query) {
      if (query.lesson && U.lesson(query.lesson) && rc.lesson !== query.lesson) { rc.lesson = query.lesson; rc.weak = false; }
      if (query.card) {
        const f = D.flashcards.find(function (x) { return x.id === query.card; });
        if (f) { rc.lesson = f.lesson; rc.weak = false; ordered(); rc.i = Math.max(0, rc.order.indexOf(f.id)); rc.flipped = false; }
      }
      const cards = Store.get().cards;
      const list = ordered();
      const scope = rc.lesson ? D.flashcards.filter(function (f) { return f.lesson === rc.lesson; }) : D.flashcards;
      const cnt = [0, 0, 0, 0]; let unseen = 0;
      scope.forEach(function (f) { const c = cards[f.id]; if (!c) unseen++; else cnt[c.level]++; });

      let cardHtml;
      if (!list.length) {
        cardHtml = U.empty('party-popper', rc.weak ? 'Không còn thẻ yếu' : 'Không có thẻ', rc.weak ? 'Không có thẻ nào đang ở mức "Chưa nhớ" hoặc "Khó nhớ" trong phạm vi này.' : '', '<button class="btn btn-secondary btn-sm" type="button" data-action="all">Luyện tất cả thẻ</button>');
      } else {
        const f = list[rc.i], c = cards[f.id], l = U.lesson(f.lesson);
        cardHtml =
          '<div class="fc-progress"><span>Thẻ ' + (rc.i + 1) + ' / ' + list.length + '</span>' + U.progressBar((rc.i + 1) / list.length * 100, 'Vị trí thẻ') + '</div>' +
          '<div class="flashcard' + (rc.flipped ? ' flipped' : '') + '" id="flashcard">' +
            '<div class="fc-inner">' +
              '<section class="fc-face fc-front" aria-hidden="' + rc.flipped + '">' +
                '<div class="fc-top"><span class="badge">Chương ' + l.chapter + ' · ' + esc(l.title) + '</span>' + (c ? '<span class="badge ' + LEVELS[c.level].cls + '">' + LEVELS[c.level].label + '</span>' : '<span class="badge">Thẻ mới</span>') + '</div>' +
                '<p class="fc-kicker">Câu hỏi</p><h2 class="fc-q">' + esc(f.q) + '</h2>' +
                '<label for="fcAttempt" class="small muted">Tự trả lời trước khi xem đáp án (không bắt buộc)</label>' +
                '<textarea id="fcAttempt" class="input" rows="2" placeholder="Viết ra điều bạn nhớ…"' + (rc.flipped ? ' tabindex="-1"' : '') + '></textarea>' +
                '<button class="btn btn-primary" type="button" data-action="flip"' + (rc.flipped ? ' tabindex="-1"' : '') + '>' + ic('rotate-3d') + 'Lật thẻ – xem đáp án</button>' +
              '</section>' +
              '<section class="fc-face fc-back" aria-hidden="' + !rc.flipped + '">' +
                '<p class="fc-kicker">Đáp án</p><h2 class="fc-a">' + esc(f.a) + '</h2><p class="fc-explain">' + esc(f.explain) + '</p>' +
                '<div id="fcMine" class="fc-mine" hidden></div>' +
                '<p class="small muted">Bạn nhớ câu này ở mức nào?</p>' +
                '<div class="rate" role="group" aria-label="Đánh giá mức độ ghi nhớ">' + LEVELS.map(function (lv) {
                  return '<button type="button" class="rate-btn ' + lv.cls + '" data-action="rate" data-lv="' + lv.k + '"' + (rc.flipped ? '' : ' tabindex="-1"') + '>' + ic(lv.icon) + '<span>' + lv.label + '</span><kbd>' + (lv.k + 1) + '</kbd></button>';
                }).join('') + '</div>' +
                '<button class="btn btn-ghost btn-sm" type="button" data-action="flip"' + (rc.flipped ? '' : ' tabindex="-1"') + '>' + ic('undo-2') + 'Xem lại câu hỏi</button>' +
              '</section>' +
            '</div>' +
          '</div>' +
          '<div class="btn-row center fc-nav">' +
            '<button class="btn btn-secondary" type="button" data-action="prev"' + (rc.i === 0 ? ' disabled' : '') + '>' + ic('arrow-left') + 'Thẻ trước</button>' +
            '<button class="btn btn-secondary" type="button" data-action="shuffle">' + ic('shuffle') + 'Xáo trộn</button>' +
            '<button class="btn btn-secondary" type="button" data-action="next"' + (rc.i >= list.length - 1 ? ' disabled' : '') + '>Thẻ sau' + ic('arrow-right') + '</button>' +
          '</div>' +
          '<p class="muted small center">Phím tắt: <kbd>Space</kbd> lật thẻ · <kbd>←</kbd> <kbd>→</kbd> chuyển thẻ · <kbd>1</kbd>–<kbd>4</kbd> đánh giá</p>';
      }

      return U.pageHead('Active Recall – Luyện tập ghi nhớ', 'Tự nhớ lại trước, xem đáp án sau. Thẻ “Chưa nhớ” và “Khó nhớ” được tự động đưa vào lịch Spaced Repetition.', '', 'Phương pháp học') +
        '<div class="recall-layout">' +
          '<section class="card recall-main">' +
            '<div class="filters-inline">' +
              '<div class="field grow"><label for="rcLesson">Chương / chủ đề</label><select id="rcLesson" class="input">' + lessonOptions(rc.lesson, 'Tất cả chương (' + D.flashcards.length + ' thẻ)') + '</select></div>' +
              '<label class="switch"><input type="checkbox" id="rcWeak"' + (rc.weak ? ' checked' : '') + '><span class="switch-ui" aria-hidden="true"></span><span>Chỉ luyện thẻ còn yếu</span></label>' +
            '</div>' + cardHtml +
          '</section>' +
          '<aside class="recall-side">' +
            '<section class="card"><h2 class="card-title">' + ic('chart-pie') + 'Thống kê ' + (rc.lesson ? 'chương ' + U.lesson(rc.lesson).chapter : 'toàn bộ') + '</h2>' +
              '<div class="remember-sum"><div class="ok"><strong>' + (cnt[2] + cnt[3]) + '</strong><span>Đã nhớ</span></div><div class="no"><strong>' + (cnt[0] + cnt[1]) + '</strong><span>Chưa nhớ</span></div><div><strong>' + unseen + '</strong><span>Chưa luyện</span></div></div>' +
              '<ul class="level-list">' + LEVELS.map(function (lv) {
                return '<li><span class="dot ' + lv.cls + '"></span><span>' + lv.label + '</span><strong>' + cnt[lv.k] + '</strong></li>';
              }).join('') + '</ul>' +
              '<button class="btn btn-secondary btn-block" type="button" data-action="weak"' + (cnt[0] + cnt[1] ? '' : ' disabled') + '>' + ic('target') + 'Luyện lại ' + (cnt[0] + cnt[1]) + ' thẻ còn yếu</button>' +
            '</section>' +
            '<section class="card study-bg"><h2 class="card-title">' + ic('lightbulb') + 'Vì sao hiệu quả?</h2><p class="small">Việc chủ động truy xuất thông tin từ trí nhớ (thay vì đọc lại) giúp củng cố ghi nhớ – đây là “hiệu ứng kiểm tra” được nhiều nghiên cứu tâm lý học giáo dục ghi nhận.</p><a class="link-sm" href="#spaced">Xem lịch ôn tập ' + ic('arrow-right') + '</a></section>' +
          '</aside>' +
        '</div>';
    },
    mount: function (root) {
      root.querySelector('#rcLesson').addEventListener('change', function (e) { rc.lesson = e.target.value; App.rerender(); });
      root.querySelector('#rcWeak').addEventListener('change', function (e) { rc.weak = e.target.checked; App.rerender(); });
      function flip() {
        rc.flipped = !rc.flipped;
        const att = root.querySelector('#fcAttempt');
        const mine = att ? att.value.trim() : '';
        rc.attempt = mine;
        App.rerender(function (r) {
          const box = r.querySelector('#fcMine');
          if (rc.flipped && rc.attempt && box) { box.hidden = false; box.innerHTML = '<strong>Câu trả lời của bạn:</strong> ' + esc(rc.attempt); }
          if (!rc.flipped && rc.attempt) { const t = r.querySelector('#fcAttempt'); if (t) t.value = rc.attempt; }
          const target = r.querySelector(rc.flipped ? '.rate-btn' : '[data-action="flip"]');
          if (target) target.focus();
        });
      }
      function rate(lv) {
        const list = ordered(); const f = list[rc.i];
        if (!f || !rc.flipped) return;
        Store.update(function (s) {
          const c = s.cards[f.id] || { count: 0 };
          c.level = lv; c.reviewedAt = Date.now(); c.count = (c.count || 0) + 1;
          s.cards[f.id] = c;
        });
        const title = 'Thẻ: ' + f.q;
        if (lv <= 1) {
          Store.scheduleReview({ title: title, lesson: f.lesson, cardId: f.id, stage: 0, dueInDays: lv === 0 ? 0 : 1 });
        } else {
          const st = Store.get();
          const r = st.reviews.find(function (x) { return x.cardId === f.id && !x.mastered; });
          if (r) Store.update(function () { r.stage = lv === 3 ? 2 : 1; r.due = Store.addDaysISO(Store.todayISO(), Store.INTERVALS[r.stage]); });
        }
        Store.log('flashcard', 'Luyện flashcard: ' + LEVELS[lv].label);
        U.toast(lv <= 1 ? 'Đã lưu "' + LEVELS[lv].label + '" – thẻ được thêm vào lịch ôn ' + (lv === 0 ? 'hôm nay' : 'ngày mai') : 'Đã lưu "' + LEVELS[lv].label + '"', lv <= 1 ? 'info' : 'success');
        rc.flipped = false; rc.attempt = '';
        const wasLast = rc.i >= list.length - 1;
        const n = ordered();
        if (!rc.weak && !wasLast) rc.i++;
        if (rc.weak && rc.i >= n.length) rc.i = Math.max(0, n.length - 1);
        if (!rc.weak && wasLast) U.toast('Bạn đã đi hết bộ thẻ! Xáo trộn để luyện lại hoặc luyện thẻ còn yếu.', 'success');
        App.rerender(function (r) { const b = r.querySelector('[data-action="flip"]'); if (b) b.focus(); });
      }
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b || b.disabled) return;
        const a = b.dataset.action;
        if (a === 'flip') flip();
        if (a === 'rate') rate(Number(b.dataset.lv));
        if (a === 'next') { rc.i++; rc.flipped = false; rc.attempt = ''; App.rerender(); }
        if (a === 'prev') { rc.i = Math.max(0, rc.i - 1); rc.flipped = false; rc.attempt = ''; App.rerender(); }
        if (a === 'shuffle') {
          const o = rc.order.slice();
          for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = o[i]; o[i] = o[j]; o[j] = t; }
          rc.order = o; rc.i = 0; rc.flipped = false; U.toast('Đã xáo trộn thứ tự thẻ', 'info'); App.rerender();
        }
        if (a === 'weak') { rc.weak = true; rc.i = 0; rc.flipped = false; App.rerender(); }
        if (a === 'all') { rc.weak = false; rc.i = 0; App.rerender(); }
      });
      this.keys = function (e) {
        if (e.target.closest('input, textarea, select')) return;
        if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); flip(); }
        else if (e.key === 'ArrowRight') { const b = root.querySelector('[data-action="next"]'); if (b && !b.disabled) b.click(); }
        else if (e.key === 'ArrowLeft') { const b = root.querySelector('[data-action="prev"]'); if (b && !b.disabled) b.click(); }
        else if (/^[1-4]$/.test(e.key) && rc.flipped) rate(Number(e.key) - 1);
      };
      document.addEventListener('keydown', this.keys);
    },
    unmount: function () { document.removeEventListener('keydown', this.keys); }
  };

  /* ================================================================== */
  /* TRANG 7: SPACED REPETITION                                          */
  /* ================================================================== */
  const sp = { weekOffset: 0, day: null };
  const RATINGS = [
    { k: 'again', label: 'Quên', cls: 'lv0', hint: 'Ôn lại sau 1 ngày' },
    { k: 'hard', label: 'Khó', cls: 'lv1', hint: 'Giữ nguyên mốc' },
    { k: 'good', label: 'Nhớ', cls: 'lv2', hint: 'Lên mốc tiếp theo' },
    { k: 'easy', label: 'Dễ', cls: 'lv3', hint: 'Vượt 2 mốc' }
  ];
  function reviewRow(r, today) {
    const late = r.due < today;
    return '<li class="rv-item' + (late ? ' late' : '') + '">' +
      '<div class="rv-text"><strong>' + esc(r.title) + '</strong><small>' + (r.lesson ? esc(U.lessonTitle(r.lesson)) + ' · ' : '') + 'Mốc ' + (r.stage + 1) + '/5 (' + Store.INTERVALS[r.stage] + ' ngày)' + (r.history.length ? ' · đã ôn ' + r.history.length + ' lần' : '') + '</small></div>' +
      '<span class="badge ' + (late ? 'badge-danger' : r.due === today ? 'badge-warn' : '') + '">' + U.relDay(r.due) + '</span>' +
      '<div class="rv-actions">' +
        (r.cardId && r.cardId.indexOf('quiz-') !== 0 ? '<a class="btn btn-ghost btn-sm" href="#recall--card--' + r.cardId + '">' + ic('layers') + 'Xem thẻ</a>' : '') +
        '<div class="rate sm" role="group" aria-label="Đánh dấu hoàn thành và mức độ ghi nhớ: ' + esc(r.title) + '">' + RATINGS.map(function (x) {
          return '<button type="button" class="rate-btn ' + x.cls + '" data-action="done" data-id="' + r.id + '" data-r="' + x.k + '" title="' + x.hint + '">' + x.label + '</button>';
        }).join('') + '</div>' +
        '<button class="icon-btn sm" type="button" data-action="del" data-id="' + r.id + '" aria-label="Xóa mục ôn tập">' + ic('trash-2') + '</button>' +
      '</div></li>';
  }
  P.spaced = {
    title: 'Spaced Repetition',
    render: function () {
      const s = Store.get(), today = Store.todayISO();
      const active = s.reviews.filter(function (r) { return !r.mastered; });
      const overdue = active.filter(function (r) { return r.due < today; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
      const dueToday = active.filter(function (r) { return r.due === today; });
      const mastered = s.reviews.filter(function (r) { return r.mastered; });
      const doneCount = s.reviews.reduce(function (a, r) { return a + r.history.length; }, 0);
      const weekDone = s.reviews.reduce(function (a, r) { return a + r.history.filter(function (h) { return U.daysBetween(h.date, today) < 7; }).length; }, 0);

      // Lịch tuần (bắt đầu từ thứ Hai)
      const now = new Date(); const dow = (now.getDay() + 6) % 7;
      const monday = Store.addDaysISO(today, -dow + sp.weekOffset * 7);
      const days = []; for (let i = 0; i < 7; i++) days.push(Store.addDaysISO(monday, i));
      if (!sp.day || days.indexOf(sp.day) === -1) sp.day = days.indexOf(today) > -1 ? today : days[0];
      const cal = days.map(function (d, i) {
        const n = active.filter(function (r) { return r.due === d; }).length;
        const od = d === today ? overdue.length : 0;
        const isSel = d === sp.day;
        return '<button type="button" class="cal-day' + (d === today ? ' today' : '') + (isSel ? ' selected' : '') + (d < today ? ' past' : '') + '" data-action="day" data-d="' + d + '" aria-pressed="' + isSel + '" aria-label="' + ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'][i] + ' ' + U.fmtDate(d) + ': ' + (n + od) + ' mục">' +
          '<span class="cal-wd">' + ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i] + '</span><span class="cal-date">' + d.slice(8, 10) + '</span>' +
          '<span class="cal-count' + (n + od ? ' has' : '') + '">' + (n + od ? (n + od) : '·') + '</span></button>';
      }).join('');
      const selItems = active.filter(function (r) { return r.due === sp.day; });
      const selList = (sp.day === today ? overdue.concat(selItems) : selItems);

      const upcoming = active.filter(function (r) { return r.due > today; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; }).slice(0, 8);

      return U.pageHead('Spaced Repetition – Ôn tập ngắt quãng', 'Ôn lại đúng lúc sắp quên theo các mốc 1 – 3 – 7 – 14 – 30 ngày. Mức độ ghi nhớ quyết định ngày ôn tiếp theo.', '', 'Phương pháp học') +
        U.notice('info', 'Lịch ôn chỉ hiển thị trong website này. Website <strong>không gửi thông báo</strong> qua email, điện thoại hay trình duyệt – hãy mở trang Tổng quan mỗi ngày để xem nội dung đến hạn.') +
        '<section class="stats-grid compact" aria-label="Thống kê ôn tập">' +
          '<div class="card stat-card"><span class="stat-label">Đến hạn hôm nay</span><strong class="stat-value">' + dueToday.length + '</strong></div>' +
          '<div class="card stat-card"><span class="stat-label">Quá hạn</span><strong class="stat-value' + (overdue.length ? ' danger' : '') + '">' + overdue.length + '</strong></div>' +
          '<div class="card stat-card"><span class="stat-label">Đang theo dõi</span><strong class="stat-value">' + active.length + '</strong></div>' +
          '<div class="card stat-card"><span class="stat-label">Lượt ôn 7 ngày qua</span><strong class="stat-value">' + weekDone + '</strong><span class="stat-note">Tổng ' + doneCount + ' lượt</span></div>' +
          '<div class="card stat-card"><span class="stat-label">Đã thuộc (qua mốc 30 ngày)</span><strong class="stat-value success">' + mastered.length + '</strong></div>' +
        '</section>' +
        '<div class="bento">' +
          '<section class="card b-8"><div class="card-head"><h2>' + ic('calendar-days') + 'Lịch ôn tập</h2>' +
            '<div class="btn-row tight"><button class="icon-btn sm" type="button" data-action="week" data-d="-1" aria-label="Tuần trước">' + ic('chevron-left') + '</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-action="week" data-d="0">Tuần này</button>' +
            '<button class="icon-btn sm" type="button" data-action="week" data-d="1" aria-label="Tuần sau">' + ic('chevron-right') + '</button></div></div>' +
            '<p class="muted small">' + U.fmtDate(days[0]) + ' – ' + U.fmtDate(days[6]) + '</p>' +
            '<div class="cal" role="group" aria-label="Chọn ngày">' + cal + '</div>' +
            '<h3 class="side-h">' + (sp.day === today ? 'Cần ôn hôm nay' + (overdue.length ? ' (gồm ' + overdue.length + ' mục quá hạn)' : '') : 'Ngày ' + U.fmtDate(sp.day)) + '</h3>' +
            (selList.length ? '<ul class="rv-list">' + selList.map(function (r) { return reviewRow(r, today); }).join('') + '</ul>'
              : U.empty('calendar-check', sp.day < today ? 'Không có mục nào' : 'Không có nội dung cần ôn', sp.day === today ? 'Bạn đã ôn xong mọi thứ đến hạn hôm nay.' : '')) +
            '<p class="muted small">Bấm <strong>Quên / Khó / Nhớ / Dễ</strong> để đánh dấu hoàn thành và điều chỉnh ngày ôn tiếp theo.</p>' +
          '</section>' +
          '<section class="card b-4"><div class="card-head"><h2>' + ic('plus-circle') + 'Tạo nhiệm vụ ôn tập</h2></div>' +
            '<form data-form="add-review" class="stack">' +
              '<div class="field"><label for="rvTitle">Nội dung cần ôn</label><input id="rvTitle" class="input" required maxlength="160" placeholder="Ví dụ: 5 tiêu chí CRAAP"></div>' +
              '<div class="field"><label for="rvLesson">Bài học</label><select id="rvLesson" class="input">' + lessonOptions('', 'Không gắn bài học') + '</select></div>' +
              '<div class="field"><label for="rvStage">Lần ôn đầu tiên</label><select id="rvStage" class="input">' + Store.INTERVALS.map(function (d, i) { return '<option value="' + i + '">Sau ' + d + ' ngày</option>'; }).join('') + '</select></div>' +
              '<button class="btn btn-primary btn-block" type="submit">' + ic('calendar-plus') + 'Thêm vào lịch</button>' +
            '</form>' +
            '<h3 class="side-h">Các mốc ôn tập</h3><ol class="intervals">' + Store.INTERVALS.map(function (d) { return '<li><span>' + d + '</span>ngày</li>'; }).join('') + '</ol>' +
          '</section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('calendar-clock') + 'Sắp tới</h2></div>' +
            (upcoming.length ? '<ul class="review-mini">' + upcoming.map(function (r) { return '<li><span>' + esc(r.title) + '</span><span class="badge">' + U.fmtDate(r.due) + '</span></li>'; }).join('') + '</ul>' : U.empty('calendar', 'Chưa có lịch sắp tới', 'Tạo nhiệm vụ ôn tập hoặc luyện flashcard để bắt đầu.')) +
          '</section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('award') + 'Đã thuộc</h2></div>' +
            (mastered.length ? '<ul class="review-mini">' + mastered.slice(-8).reverse().map(function (r) { return '<li><span>' + esc(r.title) + '</span><span class="badge badge-success">' + ic('check') + '</span></li>'; }).join('') + '</ul>' : U.empty('award', 'Chưa có nội dung nào qua mốc 30 ngày', '')) +
          '</section>' +
        '</div>';
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'day') { sp.day = b.dataset.d; App.rerender(function (r) { const x = r.querySelector('[data-d="' + sp.day + '"].cal-day'); if (x) x.focus(); }); }
        if (a === 'week') { const d = Number(b.dataset.d); sp.weekOffset = d === 0 ? 0 : sp.weekOffset + d; sp.day = null; App.rerender(); }
        if (a === 'done') {
          const r = Store.completeReview(b.dataset.id, b.dataset.r);
          Store.log('review', 'Ôn tập: ' + r.title);
          U.toast(r.mastered ? 'Tuyệt vời! Nội dung đã qua mốc 30 ngày – chuyển sang "Đã thuộc".' : 'Đã ôn. Lần tiếp theo: ' + U.fmtDate(r.due), 'success');
          App.rerender();
        }
        if (a === 'del') {
          U.confirm('Xóa mục ôn tập?', 'Mục này sẽ bị xóa khỏi lịch.', 'Xóa', true).then(function (ok) {
            if (!ok) return;
            Store.update(function (s) { s.reviews = s.reviews.filter(function (x) { return x.id !== b.dataset.id; }); });
            App.rerender();
          });
        }
      });
      root.querySelector('[data-form="add-review"]').addEventListener('submit', function (e) {
        e.preventDefault();
        const f = e.target, title = f.querySelector('#rvTitle').value.trim();
        if (!title) return;
        const stage = Number(f.querySelector('#rvStage').value);
        const r = Store.scheduleReview({ title: title, lesson: f.querySelector('#rvLesson').value, stage: stage });
        U.toast('Đã thêm vào lịch: ôn ngày ' + U.fmtDate(r.due), 'success');
        App.rerender();
      });
    }
  };

  /* ================================================================== */
  /* TRANG 8: SOCRATIC                                                   */
  /* ================================================================== */
  const so = { id: null, step: 0, answers: [], hints: 0, feedback: null };
  const CAUSAL = ['vi', 'boi vi', 'do', 'nen', 'cho nen', 'vi vay', 'neu', 'thi', 'bang chung', 'vi du', 'chang han', 'boi'];

  function analyze(text, step) {
    const n = ' ' + U.normalize(text).replace(/[.,;:!?()"']/g, ' ') + ' ';
    const covered = [], missing = [];
    step.keys.forEach(function (k) {
      const hit = k.words.some(function (w) { return n.indexOf(' ' + w + ' ') > -1 || n.indexOf(' ' + w) > -1; });
      (hit ? covered : missing).push(k);
    });
    const hasReason = CAUSAL.some(function (w) { return n.indexOf(' ' + w + ' ') > -1; });
    const words = n.trim().split(' ').length;
    return { covered: covered, missing: missing, hasReason: hasReason, short: words < 12 };
  }

  P.socratic = {
    title: 'Socratic',
    render: function () {
      const s = Store.get();
      if (!so.id) {
        const doneIds = s.socratic.map(function (x) { return x.id; });
        return U.pageHead('Socratic – Luyện tập tư duy', 'Không có đáp án được đưa ra ngay. Bạn trả lời từng câu hỏi gợi mở, giải thích lý do và tự đi đến kết luận.', '', 'Phương pháp học') +
          U.notice('info', 'Đây là <strong>bộ tình huống tương tác dựng sẵn</strong>. Phản hồi được tạo theo các ý then chốt (so khớp từ khóa), <strong>không phải AI</strong>. Để đối thoại Socratic tự do với AI, dùng chế độ “Luyện tập Socratic” trong <a href="#tutor">Gia sư AI</a>.') +
          '<div class="scenario-grid">' + D.socratic.map(function (sc) {
            const l = U.lesson(sc.lesson), done = doneIds.indexOf(sc.id) > -1;
            return '<article class="card scenario hoverable"><div class="lc-top"><span class="lc-icon tone-amber">' + ic('messages-square') + '</span><span class="badge">Chương ' + l.chapter + '</span>' + (done ? '<span class="badge badge-success">' + ic('check') + 'Đã làm</span>' : '') + '</div>' +
              '<h2>' + esc(sc.title) + '</h2><p>“' + esc(sc.prompt) + '”</p><div class="lc-meta"><span>' + ic('footprints') + sc.steps.length + ' bước</span></div>' +
              '<button class="btn btn-primary btn-sm" type="button" data-action="start" data-id="' + sc.id + '">' + ic('play') + (done ? 'Làm lại' : 'Bắt đầu') + '</button></article>';
          }).join('') + '</div>';
      }

      const sc = D.socratic.find(function (x) { return x.id === so.id; });
      const total = sc.steps.length;

      if (so.step >= total) {
        return U.pageHead(sc.title, 'Tổng kết quá trình trao đổi', '', 'Socratic') +
          '<div class="socratic-layout"><section class="card">' +
            '<div class="notice success">' + ic('party-popper') + '<div><strong>Bạn đã hoàn thành ' + total + ' bước suy luận.</strong> Hãy so sánh câu trả lời của mình với các ý then chốt bên dưới.</div></div>' +
            '<h2 class="card-title">' + ic('scroll-text') + 'Hành trình suy luận của bạn</h2>' +
            '<ol class="journey">' + sc.steps.map(function (st, i) {
              return '<li><p class="j-q">' + esc(st.q) + '</p><blockquote>' + esc(so.answers[i] || '(chưa trả lời)') + '</blockquote></li>';
            }).join('') + '</ol>' +
            '<h2 class="card-title">' + ic('key-round') + 'Kiến thức then chốt</h2><ul class="check-list summary">' + sc.summary.map(function (x) { return '<li>' + ic('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' +
            '<div class="btn-row">' +
              '<button class="btn btn-primary" type="button" data-action="save-review">' + ic('calendar-plus') + 'Thêm vào lịch ôn tập</button>' +
              '<button class="btn btn-secondary" type="button" data-action="to-tutor">' + ic('sparkles') + 'Tiếp tục với gia sư AI</button>' +
              '<button class="btn btn-ghost" type="button" data-action="exit">' + ic('list') + 'Chọn tình huống khác</button>' +
            '</div></section></div>';
      }

      const st = sc.steps[so.step];
      const fb = so.feedback;
      let fbHtml = '';
      if (fb) {
        fbHtml = '<div class="feedback" aria-live="polite">' +
          (fb.covered.length ? '<div class="fb-ok">' + ic('check-circle-2') + '<div><strong>Bạn đã chạm tới:</strong><ul>' + fb.covered.map(function (k) { return '<li>' + esc(k.idea) + '</li>'; }).join('') + '</ul></div></div>' : '') +
          (fb.missing.length ? '<div class="fb-think">' + ic('help-circle') + '<div><strong>Hãy suy nghĩ thêm:</strong><ul>' + fb.missing.map(function (k) { return '<li>' + esc(k.probe) + '</li>'; }).join('') + '</ul></div></div>' : '') +
          (!fb.hasReason || fb.short ? '<div class="fb-warn">' + ic('alert-triangle') + '<div><strong>Điểm chưa chặt chẽ:</strong> ' + (fb.short ? 'Câu trả lời còn ngắn. ' : '') + (!fb.hasReason ? 'Bạn chưa nêu lý do hoặc ví dụ. <em>Vì sao</em> bạn nghĩ như vậy?' : 'Hãy bổ sung ví dụ minh họa.') + '</div></div>' : '') +
          '<div class="fb-counter">' + ic('swords') + '<div><strong>Câu hỏi phản biện:</strong> ' + esc(st.counter) + '</div></div>' +
        '</div>';
      }
      const hintsHtml = so.hints ? '<ul class="hints">' + st.hints.slice(0, so.hints).map(function (h, i) { return '<li>' + ic('lightbulb') + '<span><strong>Gợi ý ' + (i + 1) + ':</strong> ' + esc(h) + '</span></li>'; }).join('') + '</ul>' : '';

      return U.pageHead(sc.title, '“' + esc(sc.prompt) + '”', '<button class="btn btn-ghost" type="button" data-action="exit">' + ic('x') + 'Thoát</button>', 'Socratic · Bước ' + (so.step + 1) + '/' + total) +
        '<div class="socratic-layout"><section class="card">' +
          '<div class="steps" aria-hidden="true">' + sc.steps.map(function (x, i) { return '<span class="' + (i < so.step ? 'done' : i === so.step ? 'now' : '') + '"></span>'; }).join('') + '</div>' +
          '<div class="tutor-hello"><span class="tutor-avatar" aria-hidden="true">' + ic('messages-square') + '</span><div><p class="eyebrow">Câu hỏi ' + (so.step + 1) + '</p><h2 class="socratic-q">' + esc(st.q) + '</h2></div></div>' +
          hintsHtml +
          '<form data-form="answer" class="stack">' +
            '<label for="soAnswer">Câu trả lời của bạn <span class="muted small">(tối thiểu 15 ký tự, hãy nêu lý do)</span></label>' +
            '<textarea id="soAnswer" class="input" rows="5" maxlength="2000" required>' + esc(so.answers[so.step] || '') + '</textarea>' +
            '<div class="btn-row">' +
              '<button class="btn btn-primary" type="submit">' + ic('send') + (fb ? 'Gửi câu trả lời đã bổ sung' : 'Gửi câu trả lời') + '</button>' +
              '<button class="btn btn-secondary" type="button" data-action="hint"' + (so.hints >= st.hints.length ? ' disabled' : '') + '>' + ic('lightbulb') + 'Gợi ý (' + (st.hints.length - so.hints) + ')</button>' +
              (fb ? '<button class="btn btn-success" type="button" data-action="next">' + (so.step === total - 1 ? 'Xem tổng kết' : 'Sang câu hỏi tiếp theo') + ic('arrow-right') + '</button>' : '') +
            '</div>' +
          '</form>' + fbHtml +
        '</section></div>';
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b || b.disabled) return;
        const a = b.dataset.action;
        if (a === 'start') { so.id = b.dataset.id; so.step = 0; so.answers = []; so.hints = 0; so.feedback = null; App.rerender(function (r) { const t = r.querySelector('#soAnswer'); if (t) t.focus(); }); }
        if (a === 'exit') { so.id = null; App.rerender(); }
        if (a === 'hint') {
          const t = root.querySelector('#soAnswer'); if (t) so.answers[so.step] = t.value;
          so.hints++; App.rerender();
        }
        if (a === 'next') {
          const t = root.querySelector('#soAnswer'); if (t && t.value.trim()) so.answers[so.step] = t.value.trim();
          so.step++; so.hints = 0; so.feedback = null;
          const sc = D.socratic.find(function (x) { return x.id === so.id; });
          if (so.step >= sc.steps.length) {
            Store.update(function (s) { s.socratic.push({ id: sc.id, t: Date.now(), answers: so.answers.slice() }); });
            Store.log('socratic', 'Hoàn thành Socratic: ' + sc.title);
          }
          App.rerender(function (r) { const x = r.querySelector('#soAnswer') || r.querySelector('h1'); if (x) x.focus(); });
        }
        if (a === 'save-review') {
          const sc = D.socratic.find(function (x) { return x.id === so.id; });
          const r = Store.scheduleReview({ title: 'Socratic: ' + sc.title, lesson: sc.lesson, stage: 0 });
          U.toast('Đã thêm vào lịch ôn ngày ' + U.fmtDate(r.due), 'success');
        }
        if (a === 'to-tutor') {
          const sc = D.socratic.find(function (x) { return x.id === so.id; });
          tutor.mode = 'socratic'; tutor.lesson = sc.lesson; tutor.input = sc.prompt;
          App.go('#tutor--builder--1');
        }
      });
      root.addEventListener('submit', function (e) {
        if (e.target.dataset.form !== 'answer') return;
        e.preventDefault();
        const t = root.querySelector('#soAnswer'), v = t.value.trim();
        if (v.length < 15) { U.toast('Hãy viết ít nhất 15 ký tự và nêu lý do của bạn', 'error'); t.focus(); return; }
        const sc = D.socratic.find(function (x) { return x.id === so.id; });
        so.answers[so.step] = v;
        so.feedback = analyze(v, sc.steps[so.step]);
        App.rerender(function (r) { const f = r.querySelector('.feedback'); if (f) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); const n = r.querySelector('[data-action="next"]'); if (n) n.focus(); });
      });
    }
  };
})(window.Pages);
