/* =========================================================================
   LƯU TRỮ DỮ LIỆU HỌC TẬP (LocalStorage)
   Dữ liệu chỉ nằm trên trình duyệt hiện tại, không gửi đi đâu, không đồng bộ
   giữa các thiết bị. Người dùng có thể xuất/nhập tệp JSON trong trang Cài đặt.
   ========================================================================= */
window.Store = (function () {
  const KEY = 'alh-marketing-v1';
  const INTERVALS = [1, 3, 7, 14, 30]; // mốc ôn tập (ngày)

  function defaults() {
    return {
      version: 1,
      createdAt: Date.now(),
      settings: { theme: 'system', sidebarCollapsed: false, name: '', startDate: '', quizTimer: true },
      links: {},
      lessonsDone: {},          // lessonId -> timestamp
      tasks: [],                // {id,title,due,status,lesson,createdAt,doneAt}
      pomo: { settings: { focus: 25, short: 5, long: 15, every: 4, sound: true }, sessions: [], timer: null, lesson: '', note: '' },
      cards: {},                // cardId -> {level, reviewedAt, count}
      reviews: [],              // lịch ôn tập ngắt quãng
      quizzes: [],              // lần làm bài
      socratic: [],             // lần hoàn thành Socratic
      essays: {}, prompts: {},  // bài nháp tự luận / prompt
      tutorLog: [],             // câu lệnh đã gửi sang gia sư AI
      feedback: [],
      activity: []              // lịch sử học tập
    };
  }

  let memoryOnly = false;
  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      return merge(defaults(), JSON.parse(raw));
    } catch (e) {
      memoryOnly = true;
      return defaults();
    }
  }

  // Ghép dữ liệu đã lưu vào cấu trúc mặc định (giữ an toàn khi nâng cấp phiên bản)
  function merge(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    Object.keys(saved).forEach(function (k) {
      const v = saved[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
        base[k] = merge(base[k], v);
      } else {
        base[k] = v;
      }
    });
    return base;
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { memoryOnly = true; }
  }

  function update(fn) { fn(state); save(); return state; }

  function log(type, label) {
    state.activity.unshift({ t: Date.now(), type: type, label: label });
    if (state.activity.length > 400) state.activity.length = 400;
    save();
  }

  function uid(p) { return (p || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  function getLink(key) {
    const own = state.links && state.links[key];
    if (own) return own;
    return (window.ALH_CONFIG.links && window.ALH_CONFIG.links[key]) || '';
  }

  /* ---------- Spaced repetition ---------- */
  function addDaysISO(iso, n) {
    const p = iso.split('-').map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return isoOf(d);
  }
  function isoOf(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function todayISO() { return isoOf(new Date()); }

  // Tạo (hoặc cập nhật) mục ôn tập
  function scheduleReview(opts) {
    // opts: {title, lesson, cardId, stage, dueInDays}
    let item = opts.cardId ? state.reviews.find(function (r) { return r.cardId === opts.cardId && !r.mastered; }) : null;
    const due = addDaysISO(todayISO(), opts.dueInDays != null ? opts.dueInDays : INTERVALS[opts.stage || 0]);
    if (item) {
      item.stage = opts.stage || 0;
      // chỉ kéo lịch sớm hơn, không đẩy lùi mục đang chờ
      if (due < item.due) item.due = due;
    } else {
      item = { id: uid('rv'), title: opts.title, lesson: opts.lesson || '', cardId: opts.cardId || '', stage: opts.stage || 0, due: due, createdAt: Date.now(), history: [], mastered: false };
      state.reviews.push(item);
    }
    save();
    return item;
  }

  // rating: 'again' | 'hard' | 'good' | 'easy'
  function completeReview(id, rating) {
    const r = state.reviews.find(function (x) { return x.id === id; });
    if (!r) return null;
    let stage = r.stage;
    if (rating === 'again') stage = 0;
    else if (rating === 'hard') stage = Math.max(0, stage);        // lặp lại mốc hiện tại
    else if (rating === 'good') stage = stage + 1;
    else if (rating === 'easy') stage = stage + 2;
    r.history.push({ date: todayISO(), rating: rating, t: Date.now() });
    r.lastDoneAt = Date.now();
    if (stage >= INTERVALS.length) {
      r.mastered = true; r.stage = INTERVALS.length - 1;
    } else {
      r.stage = stage;
      r.due = addDaysISO(todayISO(), INTERVALS[stage]);
    }
    save();
    return r;
  }

  function exportJSON() { return JSON.stringify(state, null, 2); }
  function importJSON(text) {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) throw new Error('Tệp không đúng định dạng Marketing Learning Hub.');
    state = merge(defaults(), parsed); save();
  }
  function reset() { state = defaults(); save(); }

  return {
    get: function () { return state; },
    update: update, save: save, log: log, uid: uid, getLink: getLink,
    scheduleReview: scheduleReview, completeReview: completeReview,
    INTERVALS: INTERVALS, todayISO: todayISO, addDaysISO: addDaysISO, isoOf: isoOf,
    exportJSON: exportJSON, importJSON: importJSON, reset: reset,
    isMemoryOnly: function () { return memoryOnly; }
  };
})();
