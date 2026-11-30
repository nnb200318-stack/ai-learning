/* =========================================================================
   TIỆN ÍCH GIAO DIỆN DÙNG CHUNG
   ========================================================================= */
window.U = (function () {
  const D = window.ALH_DATA;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, cls) { return '<i data-lucide="' + name + '"' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"></i>'; }
  function refreshIcons(root) {
    if (window.lucide && window.lucide.createIcons) {
      try { window.lucide.createIcons({ attrs: { 'aria-hidden': 'true', focusable: 'false' } }); } catch (e) {}
    }
  }

  function normalize(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
  }

  /* ---------- Thông báo ---------- */
  function toast(msg, type) {
    const wrap = document.getElementById('toasts');
    const el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    const ic = { success: 'check-circle-2', error: 'alert-triangle', info: 'info' }[type || 'info'];
    el.innerHTML = icon(ic) + '<span>' + esc(msg) + '</span>';
    wrap.appendChild(el);
    refreshIcons();
    setTimeout(function () { el.classList.add('out'); }, 3400);
    setTimeout(function () { el.remove(); }, 3800);
  }

  /* ---------- Hộp thoại ---------- */
  function modal(opts) {
    return new Promise(function (resolve) {
      const dlg = document.getElementById('modal');
      const actions = (opts.actions || [{ label: 'Đóng', cls: 'btn-secondary', value: null }]).map(function (a, i) {
        return '<button type="button" class="btn ' + (a.cls || 'btn-secondary') + '" data-i="' + i + '">' + (a.icon ? icon(a.icon) : '') + esc(a.label) + '</button>';
      }).join('');
      dlg.innerHTML =
        '<div class="modal-head"><h2 id="modalTitle">' + esc(opts.title) + '</h2>' +
        '<button type="button" class="icon-btn" data-close aria-label="Đóng hộp thoại">' + icon('x') + '</button></div>' +
        '<div class="modal-body">' + (opts.html || '<p>' + esc(opts.text || '') + '</p>') + '</div>' +
        '<div class="modal-foot">' + actions + '</div>';
      refreshIcons();
      let done = false;
      function finish(v) {
        if (done) return; done = true;
        if (dlg.open) dlg.close();
        resolve(v);
      }
      dlg.onclick = function (e) {
        if (e.target === dlg) return finish(null);           // bấm ra ngoài
        const b = e.target.closest('button');
        if (!b) return;
        if (b.hasAttribute('data-close')) return finish(null);
        if (b.dataset.i != null) {
          const a = opts.actions[Number(b.dataset.i)];
          finish(a.value !== undefined ? a.value : a.label);
        }
      };
      dlg.oncancel = function (e) { e.preventDefault(); finish(null); };
      dlg.onclose = function () { finish(null); };
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      if (opts.onOpen) opts.onOpen(dlg);
      const focusEl = dlg.querySelector('[autofocus]') || dlg.querySelector('.modal-foot .btn:last-child');
      if (focusEl) focusEl.focus();
    });
  }
  function confirmBox(title, text, okLabel, danger) {
    return modal({ title: title, text: text, actions: [{ label: 'Hủy', cls: 'btn-secondary', value: false }, { label: okLabel || 'Đồng ý', cls: danger ? 'btn-danger' : 'btn-primary', value: true }] });
  }

  /* ---------- Sao chép & mở liên kết ---------- */
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }
  function openExternal(url) {
    if (!url) return false;
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    return !!w || true;
  }
  function isValidUrl(s) {
    try { const u = new URL(s); return u.protocol === 'https:' || u.protocol === 'http:'; } catch (e) { return false; }
  }

  /* ---------- Ngày giờ ---------- */
  function fmtDate(iso) {
    if (!iso) return '';
    const p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }
  function fmtDateTime(t) {
    const d = new Date(t);
    return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear() + ' ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function fmtMinutes(min) {
    min = Math.round(min || 0);
    if (min < 60) return min + ' phút';
    const h = Math.floor(min / 60), m = min % 60;
    return h + ' giờ' + (m ? ' ' + m + ' phút' : '');
  }
  function daysBetween(aISO, bISO) {
    const a = aISO.split('-').map(Number), b = bISO.split('-').map(Number);
    return Math.round((new Date(b[0], b[1] - 1, b[2]) - new Date(a[0], a[1] - 1, a[2])) / 86400000);
  }
  function relDay(iso) {
    const n = daysBetween(Store.todayISO(), iso);
    if (n === 0) return 'Hôm nay';
    if (n === 1) return 'Ngày mai';
    if (n === -1) return 'Hôm qua';
    if (n < 0) return 'Quá ' + (-n) + ' ngày';
    return 'Còn ' + n + ' ngày';
  }
  const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  /* ---------- Thành phần ---------- */
  function empty(ic, title, text, action) {
    return '<div class="empty">' + '<span class="empty-icon">' + icon(ic) + '</span>' +
      '<h3>' + esc(title) + '</h3>' + (text ? '<p>' + esc(text) + '</p>' : '') + (action || '') + '</div>';
  }
  function progressBar(pct, label, cls) {
    pct = Math.max(0, Math.min(100, Math.round(pct || 0)));
    return '<div class="progress ' + (cls || '') + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '><span style="width:' + pct + '%"></span></div>';
  }
  function pageHead(title, sub, actions, eyebrow) {
    return '<header class="page-head"><div>' + (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + '</p>' : '') +
      '<h1 tabindex="-1">' + esc(title) + '</h1>' + (sub ? '<p class="page-sub">' + sub + '</p>' : '') + '</div>' +
      (actions ? '<div class="page-actions">' + actions + '</div>' : '') + '</header>';
  }
  function notice(type, html, ic) {
    return '<div class="notice ' + type + '">' + icon(ic || ({ warn: 'alert-triangle', info: 'info', success: 'check-circle-2', danger: 'alert-octagon' }[type] || 'info')) + '<div>' + html + '</div></div>';
  }
  function refBadge() {
    return window.ALH_CONFIG.course.isReferenceContent ? '<span class="badge badge-warn">' + icon('book-marked') + 'Nội dung tham khảo</span>' : '';
  }

  /* ---------- Dữ liệu môn học ---------- */
  function lesson(id) { return D.lessons.find(function (l) { return l.id === id; }); }
  function lessonTitle(id) { const l = lesson(id); return l ? 'Bài ' + l.chapter + '. ' + l.title : 'Chung'; }

  /* ---------- Âm thanh ---------- */
  let audioCtx = null;
  function beep() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      [0, 0.28, 0.56].forEach(function (off, i) {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = i === 2 ? 1046 : 784;
        g.gain.setValueAtTime(0.0001, now + off);
        g.gain.exponentialRampToValueAtTime(0.25, now + off + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.24);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now + off); o.stop(now + off + 0.26);
      });
    } catch (e) {}
  }
  function unlockAudio() {
    try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) {}
  }

  /* ---------- Thống kê (chỉ từ dữ liệu thật của người dùng) ---------- */
  function stats() {
    const s = Store.get();
    const today = Store.todayISO();
    const lessonsDone = Object.keys(s.lessonsDone).filter(function (id) { return lesson(id); }).length;
    const focusSessions = s.pomo.sessions.filter(function (x) { return x.mode === 'focus'; });
    const focusMin = focusSessions.reduce(function (a, x) { return a + (x.minutes || 0); }, 0);
    const activeReviews = s.reviews.filter(function (r) { return !r.mastered; });
    const dueReviews = activeReviews.filter(function (r) { return r.due <= today; });
    const overdue = activeReviews.filter(function (r) { return r.due < today; });
    const lastQuiz = s.quizzes.length ? s.quizzes[s.quizzes.length - 1] : null;
    const tasksDone = s.tasks.filter(function (t) { return t.status === 'done'; }).length;
    const cardIds = Object.keys(s.cards);
    const cardPractice = cardIds.reduce(function (a, k) { return a + (s.cards[k].count || 0); }, 0);
    const levels = [0, 0, 0, 0];
    cardIds.forEach(function (k) { const lv = s.cards[k].level; if (lv >= 0 && lv <= 3) levels[lv]++; });
    return {
      lessonsDone: lessonsDone, lessonsTotal: D.lessons.length,
      coursePct: D.lessons.length ? lessonsDone / D.lessons.length * 100 : 0,
      focusMin: focusMin, focusCount: focusSessions.length,
      dueReviews: dueReviews, overdue: overdue, activeReviews: activeReviews,
      lastQuiz: lastQuiz, tasksDone: tasksDone, tasksTotal: s.tasks.length,
      cardsPracticed: cardIds.length, cardPractice: cardPractice, levels: levels
    };
  }

  function currentWeek() {
    const sd = Store.get().settings.startDate;
    if (!sd) return null;
    const n = daysBetween(sd, Store.todayISO());
    if (n < 0) return 0; // chưa bắt đầu
    return Math.floor(n / 7) + 1;
  }

  return {
    esc: esc, icon: icon, refreshIcons: refreshIcons, normalize: normalize,
    toast: toast, modal: modal, confirm: confirmBox, copy: copy, openExternal: openExternal, isValidUrl: isValidUrl,
    fmtDate: fmtDate, fmtDateTime: fmtDateTime, fmtMinutes: fmtMinutes, daysBetween: daysBetween, relDay: relDay, WEEKDAYS: WEEKDAYS,
    empty: empty, progressBar: progressBar, pageHead: pageHead, notice: notice, refBadge: refBadge,
    lesson: lesson, lessonTitle: lessonTitle, beep: beep, unlockAudio: unlockAudio, stats: stats, currentWeek: currentWeek
  };
})();
