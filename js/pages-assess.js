/* =========================================================================
   TRANG: Bài tập & kiểm tra · Công cụ AI · Tiến độ · Phản hồi · Cài đặt
   ========================================================================= */
window.Pages = window.Pages || {};
(function (P) {
  const D = window.ALH_DATA, esc = U.esc, ic = U.icon;

  /* ================================================================== */
  /* TRANG 9: BÀI TẬP VÀ KIỂM TRA                                        */
  /* ================================================================== */
  function quizSets() {
    const sets = {};
    D.lessons.forEach(function (l) {
      sets['topic-' + l.id] = { id: 'topic-' + l.id, title: 'Chủ đề ' + l.chapter + ': ' + l.title, qs: D.questions.filter(function (q) { return q.lesson === l.id && q.group !== 'case'; }) };
    });
    sets.tf = { id: 'tf', title: 'Câu hỏi Đúng / Sai', qs: D.questions.filter(function (q) { return q.type === 'tf'; }) };
    sets['case'] = { id: 'case', title: 'Bài tập tình huống', qs: D.questions.filter(function (q) { return q.group === 'case'; }) };
    sets.all36 = { id: 'all36', title: 'Bài kiểm tra Marketing – 36 câu', minutes: 45, qs: D.questions.slice() };
    sets.final = { id: 'final', title: 'Bài kiểm tra tổng hợp', random: 15, minutes: 20, qs: D.questions.slice() };
    return sets;
  }
  let qz = null;          // bài đang làm
  let view = { essay: null, prompt: null };

  function startQuiz(setId, useTimer) {
    const set = quizSets()[setId];
    if (!set) return;
    let qs = set.qs.slice();
    if (set.random) {
      for (let i = qs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = qs[i]; qs[i] = qs[j]; qs[j] = t; }
      qs = qs.slice(0, set.random);
    }
    const minutes = set.minutes || Math.max(3, Math.ceil(qs.length * 1.2));
    qz = { setId: setId, title: set.title, qs: qs, answers: {}, i: 0, startedAt: Date.now(), limit: useTimer ? minutes * 60 : null, result: null };
    view = { essay: null, prompt: null };
  }

  function submitQuiz(auto) {
    if (!qz || qz.result) return;
    let score = 0; const wrong = [];
    qz.qs.forEach(function (q) { if (qz.answers[q.id] === q.answer) score++; else wrong.push(q.id); });
    const dur = Math.round((Date.now() - qz.startedAt) / 1000);
    qz.result = { score: score, total: qz.qs.length, pct: Math.round(score / qz.qs.length * 100), dur: dur, wrong: wrong, auto: !!auto };
    Store.update(function (s) {
      s.quizzes.push({ id: Store.uid('qz'), setId: qz.setId, title: qz.title, score: score, total: qz.qs.length, pct: qz.result.pct, t: Date.now(), durationSec: dur, wrong: wrong });
    });
    Store.log('quiz', qz.title + ': ' + score + '/' + qz.qs.length);
  }

  function fmtSec(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

  function renderRunner() {
    const q = qz.qs[qz.i], answered = Object.keys(qz.answers).length, total = qz.qs.length;
    const l = U.lesson(q.lesson);
    return U.pageHead(qz.title, '', '<button class="btn btn-ghost" type="button" data-action="quit">' + ic('x') + 'Thoát</button>', 'Đang làm bài') +
      '<div class="quiz-layout">' +
        '<section class="card quiz-main">' +
          '<div class="quiz-bar"><span>Câu ' + (qz.i + 1) + '/' + total + '</span>' +
            '<span class="quiz-answered">Đã trả lời ' + answered + '/' + total + '</span>' +
            (qz.limit ? '<span class="quiz-timer" id="quizTimer" role="timer" aria-label="Thời gian còn lại">' + ic('timer') + '<span>--:--</span></span>' : '<span class="muted small">' + ic('timer-off') + ' Không giới hạn thời gian</span>') +
          '</div>' +
          U.progressBar(answered / total * 100, 'Tiến độ làm bài') +
          '<fieldset class="question"><legend><span class="badge">' + (q.type === 'tf' ? 'Đúng / Sai' : q.group === 'case' ? 'Tình huống' : 'Trắc nghiệm') + ' · Chương ' + l.chapter + '</span><span class="q-text">' + esc(q.q) + '</span></legend>' +
            '<div class="options">' + q.options.map(function (o, i) {
              const id = 'opt-' + q.id + '-' + i;
              return '<label class="option" for="' + id + '"><input type="radio" name="opt" id="' + id + '" value="' + i + '"' + (qz.answers[q.id] === i ? ' checked' : '') + '><span class="opt-key">' + String.fromCharCode(65 + i) + '</span><span>' + esc(o) + '</span></label>';
            }).join('') + '</div></fieldset>' +
          '<div class="btn-row between">' +
            '<button class="btn btn-secondary" type="button" data-action="qprev"' + (qz.i === 0 ? ' disabled' : '') + '>' + ic('arrow-left') + 'Câu trước</button>' +
            (qz.i < total - 1 ? '<button class="btn btn-primary" type="button" data-action="qnext">Câu tiếp' + ic('arrow-right') + '</button>' : '<button class="btn btn-primary" type="button" data-action="submit">' + ic('send') + 'Nộp bài</button>') +
          '</div>' +
        '</section>' +
        '<aside class="card quiz-side"><h2 class="card-title">' + ic('grid-3x3') + 'Danh sách câu</h2>' +
          '<div class="palette">' + qz.qs.map(function (x, i) {
            return '<button type="button" class="pal' + (qz.answers[x.id] != null ? ' answered' : '') + (i === qz.i ? ' current' : '') + '" data-action="goto" data-i="' + i + '" aria-label="Câu ' + (i + 1) + (qz.answers[x.id] != null ? ', đã trả lời' : ', chưa trả lời') + '"' + (i === qz.i ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>';
          }).join('') + '</div>' +
          '<button class="btn btn-primary btn-block" type="button" data-action="submit">' + ic('send') + 'Nộp bài</button>' +
        '</aside>' +
      '</div>';
  }

  function renderResult() {
    const r = qz.result;
    const tone = r.pct >= 80 ? 'success' : r.pct >= 50 ? 'warn' : 'danger';
    const msg = r.pct >= 80 ? 'Rất tốt! Bạn nắm chắc nội dung này.' : r.pct >= 50 ? 'Khá ổn. Hãy xem lại các câu sai và ôn thêm.' : 'Cần ôn lại. Đọc lại bài học và luyện flashcard trước khi làm lại.';
    return U.pageHead('Kết quả: ' + qz.title, '', '', 'Bài tập và kiểm tra') +
      '<div class="result-hero card">' +
        '<div class="score-ring tone-' + tone + '" style="--p:' + r.pct + '"><span><strong>' + r.score + '/' + r.total + '</strong><small>' + r.pct + '%</small></span></div>' +
        '<div><h2>' + msg + '</h2><p class="muted">' + (r.auto ? 'Hết giờ – bài đã được nộp tự động. ' : '') + 'Thời gian làm bài: ' + fmtSec(r.dur) + '.</p>' +
        '<div class="btn-row"><button class="btn btn-primary" type="button" data-action="retry">' + ic('rotate-ccw') + 'Làm lại bài này</button>' +
        (r.wrong.length ? '<button class="btn btn-secondary" type="button" data-action="wrong-review">' + ic('calendar-plus') + 'Thêm ' + r.wrong.length + ' câu sai vào lịch ôn</button>' : '') +
        '<button class="btn btn-ghost" type="button" data-action="back">' + ic('list') + 'Về danh sách bài</button></div></div>' +
      '</div>' +
      '<section class="card"><h2 class="card-title">' + ic('list-checks') + 'Giải thích từng câu</h2><ol class="review-q">' + qz.qs.map(function (q) {
        const a = qz.answers[q.id], ok = a === q.answer;
        return '<li class="' + (ok ? 'ok' : 'no') + '"><p class="rq-q">' + ic(ok ? 'check-circle-2' : 'x-circle') + '<span>' + esc(q.q) + '</span></p>' +
          '<p class="rq-a">' + (a == null ? '<span class="muted">Bạn chưa trả lời.</span> ' : 'Bạn chọn: <strong>' + esc(q.options[a]) + '</strong>. ') + (ok ? '' : 'Đáp án đúng: <strong>' + esc(q.options[q.answer]) + '</strong>.') + '</p>' +
          '<p class="rq-e">' + esc(q.explain) + '</p></li>';
      }).join('') + '</ol></section>';
  }

  function promptCheck(text) {
    const n = ' ' + U.normalize(text) + ' ';
    const has = function (arr) { return arr.some(function (w) { return n.indexOf(w) > -1; }); };
    return [
      { k: 'Vai trò', ok: has(['ban la ', 'dong vai', 'voi vai tro', 'vai tro', 'hay la ', 'nhu mot ']), tip: 'Cho AI biết nó đóng vai ai (gia sư, trợ giảng…).' },
      { k: 'Nhiệm vụ', ok: has(['hay ', 'giai thich', 'tom tat', 'liet ke', 'tao ', 'viet ', 'so sanh', 'phan tich', 'nhan xet', 'goi y', 'de xuat']), tip: 'Nêu rõ hành động cần làm.' },
      { k: 'Bối cảnh', ok: has(['toi la', 'sinh vien', 'nam nhat', 'nganh', 'boi canh', 'doi tuong', 'nguoi doc', 'cho nguoi', 'dang hoc']), tip: 'Nói rõ bạn là ai, kết quả dành cho ai.' },
      { k: 'Định dạng', ok: has(['bang', 'gach dau dong', 'danh sach', 'doan', 'dinh dang', 'trinh bay', 'cot', 'so do', 'buoc']), tip: 'Yêu cầu hình thức trình bày (bảng, gạch đầu dòng…).' },
      { k: 'Ràng buộc', ok: has(['khong qua', 'toi da', 'khoang ', 'chi ', 'tranh', 'trong vong', 'duoi ', 'khong dung', 'it nhat']), tip: 'Đặt giới hạn độ dài, phạm vi, điều cần tránh.' },
      { k: 'Đủ chi tiết', ok: text.trim().length >= 80, tip: 'Prompt nên dài tối thiểu khoảng 80 ký tự.' }
    ];
  }

  P.quiz = {
    title: 'Bài tập và kiểm tra',
    render: function (params, query) {
      if (query.start && quizSets()[query.start] && (!qz || qz.setId !== query.start || qz.result)) {
        startQuiz(query.start, Store.get().settings.quizTimer);
        history.replaceState(null, '', '#quiz');
      }
      if (qz && !qz.result && !view.essay && !view.prompt) return renderRunner();
      if (qz && qz.result && !view.essay && !view.prompt) return renderResult();

      if (view.essay) {
        const e = D.essays.find(function (x) { return x.id === view.essay; });
        const draft = Store.get().essays[e.id] || { text: '', checks: [] };
        const words = draft.text.trim() ? draft.text.trim().split(/\s+/).length : 0;
        return U.pageHead(e.title, 'Câu hỏi tự luận · ' + esc(U.lessonTitle(e.lesson)), '<button class="btn btn-ghost" type="button" data-action="back">' + ic('arrow-left') + 'Danh sách</button>', 'Tự luận') +
          U.notice('info', 'Hệ thống <strong>không chấm tự luận tự động</strong>. Hãy tự đánh giá theo tiêu chí, hoặc nộp cho giảng viên theo hướng dẫn của lớp.') +
          '<div class="bento"><section class="card b-7"><h2 class="card-title">' + ic('pen-line') + 'Đề bài</h2><p class="lead">' + esc(e.q) + '</p>' +
            '<label for="essayText">Bài làm của bạn (tự động lưu trên trình duyệt)</label><textarea id="essayText" class="input" rows="12">' + esc(draft.text) + '</textarea>' +
            '<p class="muted small" id="essayCount">' + words + ' từ</p></section>' +
          '<section class="card b-5"><h2 class="card-title">' + ic('list-checks') + 'Tiêu chí đánh giá</h2>' +
            '<p class="muted small">Đánh dấu các tiêu chí bài làm đã đạt.</p><ul class="check-list">' + e.rubric.map(function (r, i) {
              return '<li><label class="check"><input type="checkbox" data-action="rubric" data-i="' + i + '"' + (draft.checks.indexOf(i) > -1 ? ' checked' : '') + '><span>' + esc(r) + '</span></label></li>';
            }).join('') + '</ul><p class="self-score" id="selfScore">Tự đánh giá: <strong>' + draft.checks.length + '/' + e.rubric.length + '</strong> tiêu chí</p>' +
            '<details class="ref-answer"><summary>' + ic('eye') + 'Xem đáp án tham khảo</summary><p>' + esc(e.reference) + '</p></details>' +
          '</section></div>';
      }

      if (view.prompt) {
        const t = D.promptTasks.find(function (x) { return x.id === view.prompt; });
        const saved = Store.get().prompts[t.id] || '';
        return U.pageHead(t.title, 'Thực hành viết Prompt', '<button class="btn btn-ghost" type="button" data-action="back">' + ic('arrow-left') + 'Danh sách</button>', 'Bài tập Prompt') +
          '<div class="bento"><section class="card b-7"><h2 class="card-title">' + ic('target') + 'Yêu cầu</h2><p class="lead">' + esc(t.task) + '</p>' +
            '<label for="promptText">Prompt của bạn</label><textarea id="promptText" class="input mono" rows="8" placeholder="Bạn là…  Hãy…  Tôi là…  Trình bày…  Không quá…">' + esc(saved) + '</textarea>' +
            '<div class="btn-row"><button class="btn btn-primary" type="button" data-action="check-prompt">' + ic('scan-search') + 'Kiểm tra cấu trúc</button>' +
            '<a class="btn btn-secondary" id="tryPrompt" data-action="try-prompt" target="_blank" rel="noopener noreferrer" href="' + esc(window.ALH_CONFIG.tools.chatgpt + '?q=' + encodeURIComponent(saved)) + '">' + ic('external-link') + 'Thử với ChatGPT</a></div>' +
            '<p class="muted small">Kiểm tra cấu trúc dựa trên từ khóa, chỉ mang tính gợi ý – không phải AI chấm điểm.</p></section>' +
          '<section class="card b-5" id="promptResult"><h2 class="card-title">' + ic('list-checks') + 'Kết quả kiểm tra</h2>' + U.empty('scan-search', 'Chưa kiểm tra', 'Viết prompt rồi bấm “Kiểm tra cấu trúc”.') + '</section></div>';
      }

      // Danh sách bài
      const sets = quizSets(), s = Store.get();
      const best = {};
      s.quizzes.forEach(function (a) { if (!best[a.setId] || a.pct > best[a.setId]) best[a.setId] = a.pct; });
      const formsLink = Store.getLink('forms');
      const hist = s.quizzes.slice(-8).reverse();
      const badgeBest = function (id) { return best[id] != null ? '<span class="badge ' + (best[id] >= 80 ? 'badge-success' : '') + '">Cao nhất ' + best[id] + '%</span>' : ''; };

      return U.pageHead('Bài tập và kiểm tra', 'Kiểm tra kiến thức theo chủ đề. Trắc nghiệm được chấm điểm tự động và có giải thích từng câu.', '', 'Đánh giá') +
        '<div class="quiz-options card"><label class="switch"><input type="checkbox" id="quizTimerOpt"' + (s.settings.quizTimer ? ' checked' : '') + '><span class="switch-ui" aria-hidden="true"></span><span>Bật đồng hồ tính giờ khi làm bài</span></label></div>' +
        '<div class="bento">' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('list-checks') + 'Trắc nghiệm theo chủ đề</h2></div><p class="muted small">Mỗi chủ đề 3–4 câu, gồm trắc nghiệm và đúng/sai.</p>' +
            '<ul class="set-list">' + D.lessons.map(function (l) {
              const id = 'topic-' + l.id;
              return '<li><span><strong>Chủ đề ' + l.chapter + '</strong><small>' + esc(l.title) + ' · ' + sets[id].qs.length + ' câu</small></span>' + badgeBest(id) + '<button class="btn btn-secondary btn-sm" type="button" data-action="start" data-set="' + id + '">Làm bài</button></li>';
            }).join('') + '</ul></section>' +
          '<div class="b-6 stack">' +
            '<section class="card set-card"><span class="stat-icon tone-violet">' + ic('clipboard-check') + '</span><div><h2>Bài kiểm tra tổng hợp</h2><p class="muted small">15 câu ngẫu nhiên từ toàn bộ ngân hàng câu hỏi · 20 phút</p>' + badgeBest('final') + '</div><button class="btn btn-primary btn-sm" type="button" data-action="start" data-set="final">Bắt đầu</button></section>' +
            '<section class="card set-card"><span class="stat-icon tone-cyan">' + ic('toggle-right') + '</span><div><h2>Câu hỏi Đúng / Sai</h2><p class="muted small">' + sets.tf.qs.length + ' nhận định cần phân biệt đúng, sai</p>' + badgeBest('tf') + '</div><button class="btn btn-secondary btn-sm" type="button" data-action="start" data-set="tf">Làm bài</button></section>' +
            '<section class="card set-card"><span class="stat-icon tone-amber">' + ic('briefcase') + '</span><div><h2>Bài tập tình huống</h2><p class="muted small">' + sets['case'].qs.length + ' tình huống thực tế khi dùng AI</p>' + badgeBest('case') + '</div><button class="btn btn-secondary btn-sm" type="button" data-action="start" data-set="case">Làm bài</button></section>' +
          '</div>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('pen-line') + 'Câu hỏi tự luận</h2></div><p class="muted small">Có tiêu chí đánh giá và đáp án tham khảo. Không chấm tự động.</p><ul class="set-list">' +
            D.essays.map(function (e) { const has = s.essays[e.id] && s.essays[e.id].text; return '<li><span><strong>' + esc(e.title) + '</strong><small>' + esc(U.lessonTitle(e.lesson)) + (has ? ' · đã có bản nháp' : '') + '</small></span><button class="btn btn-secondary btn-sm" type="button" data-action="essay" data-id="' + e.id + '">Viết bài</button></li>'; }).join('') + '</ul></section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('terminal') + 'Thực hành viết Prompt</h2></div><p class="muted small">Viết prompt, kiểm tra 5 thành phần và so sánh với prompt mẫu.</p><ul class="set-list">' +
            D.promptTasks.map(function (t) { return '<li><span><strong>' + esc(t.title) + '</strong><small>' + esc(t.task) + '</small></span><button class="btn btn-secondary btn-sm" type="button" data-action="prompt" data-id="' + t.id + '">Thực hành</button></li>'; }).join('') + '</ul></section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('history') + 'Lịch sử làm bài</h2></div>' +
            (hist.length ? '<ul class="set-list">' + hist.map(function (a) { return '<li><span><strong>' + esc(a.title) + '</strong><small>' + U.fmtDateTime(a.t) + ' · ' + fmtSec(a.durationSec) + '</small></span><span class="badge ' + (a.pct >= 80 ? 'badge-success' : a.pct < 50 ? 'badge-danger' : 'badge-warn') + '">' + a.score + '/' + a.total + '</span></li>'; }).join('') + '</ul>' : U.empty('history', 'Chưa có lần làm bài nào', 'Kết quả sẽ được lưu tại đây và trong trang Tiến độ.')) +
          '</section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('file-spreadsheet') + 'Bài kiểm tra đầy đủ – 36 câu</h2></div>' +
            (formsLink ? '<p>Bài kiểm tra 36 câu trên Google Forms, chia theo 8 chủ đề và phần tình huống. Google Forms tự chấm điểm và hiện giải thích sau khi nộp. Kết quả làm trên Google Forms <strong>không</strong> được ghi vào trang Tiến độ của website.</p><a class="btn btn-secondary" href="' + esc(formsLink) + '" target="_blank" rel="noopener noreferrer">' + ic('external-link') + 'Mở Google Forms</a>'
              : '<p>Làm đủ 36 câu Marketing thuộc 8 chủ đề và tình huống. Bài làm được chấm tự động, có giải thích đáp án và lưu tiến độ trên trình duyệt. Đây là bài kiểm tra nội bộ, chưa phải Google Forms.</p><a class="btn btn-primary" href="#quiz--start--all36">' + ic('clipboard-check') + 'Làm bài 36 câu</a>') +
          '</section>' +
        '</div>';
    },
    mount: function (root) {
      const self = this;
      // Đồng hồ làm bài
      if (qz && !qz.result && qz.limit && !view.essay && !view.prompt) {
        const el = root.querySelector('#quizTimer span');
        const upd = function () {
          const left = qz.limit - Math.round((Date.now() - qz.startedAt) / 1000);
          if (left <= 0) { clearInterval(self.iv); submitQuiz(true); App.rerender(); U.toast('Hết giờ! Bài đã được nộp tự động.', 'info'); return; }
          el.textContent = fmtSec(left);
          el.parentNode.classList.toggle('low', left <= 60);
        };
        upd(); self.iv = setInterval(upd, 1000);
      }
      root.addEventListener('change', function (e) {
        const t = e.target;
        if (t.name === 'opt' && qz) {
          qz.answers[qz.qs[qz.i].id] = Number(t.value);
          const answered = Object.keys(qz.answers).length;
          root.querySelector('.quiz-answered').textContent = 'Đã trả lời ' + answered + '/' + qz.qs.length;
          const bar = root.querySelector('.quiz-main .progress');
          bar.setAttribute('aria-valuenow', Math.round(answered / qz.qs.length * 100));
          bar.firstChild.style.width = (answered / qz.qs.length * 100) + '%';
          const pal = root.querySelector('.pal.current'); if (pal) pal.classList.add('answered');
        }
        if (t.id === 'quizTimerOpt') Store.update(function (s) { s.settings.quizTimer = t.checked; });
        if (t.dataset.action === 'rubric') {
          Store.update(function (s) {
            const d = s.essays[view.essay] || (s.essays[view.essay] = { text: '', checks: [] });
            const i = Number(t.dataset.i);
            d.checks = d.checks.filter(function (x) { return x !== i; });
            if (t.checked) d.checks.push(i);
          });
          const e = D.essays.find(function (x) { return x.id === view.essay; });
          root.querySelector('#selfScore strong').textContent = Store.get().essays[view.essay].checks.length + '/' + e.rubric.length;
        }
      });
      const essay = root.querySelector('#essayText');
      if (essay) essay.addEventListener('input', function () {
        Store.update(function (s) { const d = s.essays[view.essay] || (s.essays[view.essay] = { text: '', checks: [] }); d.text = essay.value; });
        const w = essay.value.trim() ? essay.value.trim().split(/\s+/).length : 0;
        root.querySelector('#essayCount').textContent = w + ' từ · đã lưu';
      });
      const pt = root.querySelector('#promptText');
      if (pt) pt.addEventListener('input', function () {
        Store.update(function (s) { s.prompts[view.prompt] = pt.value; });
        root.querySelector('#tryPrompt').href = window.ALH_CONFIG.tools.chatgpt + '?q=' + encodeURIComponent(pt.value.trim());
      });

      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b || b.disabled) return;
        const a = b.dataset.action;
        if (a === 'start') { startQuiz(b.dataset.set, Store.get().settings.quizTimer); App.rerender(function (r) { const x = r.querySelector('input[name="opt"]'); if (x) x.focus(); }); }
        if (a === 'qnext') { qz.i++; App.rerender(function (r) { const x = r.querySelector('input[name="opt"]:checked') || r.querySelector('input[name="opt"]'); if (x) x.focus(); }); }
        if (a === 'qprev') { qz.i--; App.rerender(function (r) { const x = r.querySelector('input[name="opt"]:checked') || r.querySelector('input[name="opt"]'); if (x) x.focus(); }); }
        if (a === 'goto') { qz.i = Number(b.dataset.i); App.rerender(function (r) { const x = r.querySelector('input[name="opt"]'); if (x) x.focus(); }); }
        if (a === 'submit') {
          const left = qz.qs.length - Object.keys(qz.answers).length;
          const go = function () { clearInterval(self.iv); submitQuiz(false); App.rerender(); };
          if (left) U.confirm('Nộp bài?', 'Bạn còn ' + left + ' câu chưa trả lời. Câu chưa trả lời sẽ bị tính sai.', 'Nộp bài').then(function (ok) { if (ok) go(); });
          else go();
        }
        if (a === 'quit') {
          U.confirm('Thoát bài làm?', 'Bài đang làm sẽ không được lưu kết quả.', 'Thoát', true).then(function (ok) { if (ok) { clearInterval(self.iv); qz = null; App.rerender(); } });
        }
        if (a === 'retry') { startQuiz(qz.setId, Store.get().settings.quizTimer); App.rerender(); }
        if (a === 'back') { qz = null; view = { essay: null, prompt: null }; App.rerender(); }
        if (a === 'wrong-review') {
          qz.result.wrong.forEach(function (id) {
            const q = D.questions.find(function (x) { return x.id === id; });
            Store.scheduleReview({ title: 'Câu sai: ' + q.q, lesson: q.lesson, cardId: 'quiz-' + id, stage: 0 });
          });
          U.toast('Đã thêm ' + qz.result.wrong.length + ' câu vào lịch ôn ngày mai', 'success');
          b.disabled = true;
        }
        if (a === 'essay') { qz = null; view = { essay: b.dataset.id, prompt: null }; App.rerender(); }
        if (a === 'prompt') { qz = null; view = { essay: null, prompt: b.dataset.id }; App.rerender(); }
        if (a === 'check-prompt') {
          const text = root.querySelector('#promptText').value;
          const t = D.promptTasks.find(function (x) { return x.id === view.prompt; });
          if (!text.trim()) { U.toast('Hãy viết prompt trước', 'error'); return; }
          const res = promptCheck(text), ok = res.filter(function (r) { return r.ok; }).length;
          root.querySelector('#promptResult').innerHTML = '<h2 class="card-title">' + ic('list-checks') + 'Kết quả kiểm tra: ' + ok + '/' + res.length + '</h2>' +
            '<ul class="check-list">' + res.map(function (r) { return '<li class="' + (r.ok ? 'is-ok' : 'is-no') + '">' + ic(r.ok ? 'check-circle-2' : 'circle-dashed') + '<span><strong>' + r.k + '</strong>' + (r.ok ? '' : '<small>' + esc(r.tip) + '</small>') + '</span></li>'; }).join('') + '</ul>' +
            '<h3 class="side-h">Prompt mẫu để so sánh</h3><pre class="prompt-preview">' + esc(t.sample) + '</pre>';
          U.refreshIcons();
          Store.log('prompt', 'Thực hành prompt: ' + t.title + ' (' + ok + '/' + res.length + ')');
        }
        if (a === 'try-prompt') {
          const text = root.querySelector('#promptText').value.trim();
          if (!text) { e.preventDefault(); U.toast('Hãy viết prompt trước', 'error'); return; }
          U.copy(text);
        }
      });
    },
    unmount: function () { clearInterval(this.iv); }
  };

  /* ================================================================== */
  /* TRANG 10: CÔNG CỤ AI                                                */
  /* ================================================================== */
  P.tools = {
    title: 'Công cụ AI & Marketing',
    render: function () {
      const urls = window.ALH_CONFIG.tools;
      return U.pageHead('Công cụ AI và Marketing hỗ trợ học tập', 'Các công cụ được <strong>liên kết sang website chính thức</strong>. Marketing Learning Hub không tích hợp API của các công cụ này và không gửi dữ liệu của bạn cho chúng.', '', 'Công cụ') +
        U.notice('warn', 'Trước khi tải tài liệu lên bất kỳ công cụ nào: xóa thông tin cá nhân, chỉ dùng tài liệu bạn có quyền chia sẻ và đọc điều khoản sử dụng của công cụ.') +
        '<div class="tool-grid">' + D.tools.map(function (t) {
          const canSearch = t.id === 'perplexity' || t.id === 'chatgpt';
          const searchBase = t.id === 'perplexity' ? 'https://www.perplexity.ai/search?q=' : urls.chatgpt + '?q=';
          return '<article class="card tool tool-' + t.color + '">' +
            '<header class="tool-head"><span class="tool-icon">' + ic(t.icon) + '</span><div><h2>' + esc(t.name) + '</h2><span class="badge">' + ic('external-link') + 'Liên kết ngoài</span></div></header>' +
            '<p>' + esc(t.desc) + '</p>' +
            '<h3 class="side-h">Chức năng</h3><ul class="dot-list">' + t.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
            '<h3 class="side-h">Hướng dẫn sử dụng</h3><ol class="steps-list">' + t.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
            '<h3 class="side-h">Câu lệnh / bài thực hành mẫu</h3><ul class="prompt-list">' + t.prompts.map(function (p, i) {
              return '<li><p>' + esc(p) + '</p><div class="pl-actions"><button class="btn btn-ghost btn-sm" type="button" data-action="copy" data-t="' + t.id + '" data-i="' + i + '">' + ic('copy') + 'Sao chép</button>' +
                (canSearch ? '<a class="btn btn-ghost btn-sm" data-action="ask" data-t="' + t.id + '" data-i="' + i + '" target="_blank" rel="noopener noreferrer" href="' + esc(searchBase + encodeURIComponent(p)) + '">' + ic('send') + 'Hỏi ngay</a>' : '') + '</div></li>';
            }).join('') + '</ul>' +
            '<a class="btn btn-primary btn-block" href="' + esc(urls[t.id]) + '" target="_blank" rel="noopener noreferrer">' + ic('external-link') + 'Mở ' + esc(t.name) + '</a>' +
            '<p class="muted small tool-url">' + esc(urls[t.id].replace(/^https:\/\//, '').replace(/\/$/, '')) + '</p>' +
          '</article>';
        }).join('') + '</div>';
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const t = D.tools.find(function (x) { return x.id === b.dataset.t; });
        const p = t.prompts[Number(b.dataset.i)];
        if (b.dataset.action === 'copy') U.copy(p).then(function (ok) { U.toast(ok ? 'Đã sao chép câu lệnh' : 'Không sao chép được', ok ? 'success' : 'error'); });
        if (b.dataset.action === 'ask') { Store.log('tool', 'Mở ' + t.name + ' với câu lệnh mẫu'); }
      });
    }
  };

  /* ================================================================== */
  /* TRANG 11: TIẾN ĐỘ HỌC TẬP                                           */
  /* ================================================================== */
  let range = 'day';
  const ACT = { lesson: ['book-check', 'Bài học'], pomodoro: ['timer', 'Pomodoro'], flashcard: ['layers', 'Flashcard'], review: ['repeat', 'Ôn tập'], quiz: ['clipboard-check', 'Kiểm tra'], socratic: ['messages-square', 'Socratic'], task: ['list-checks', 'Nhiệm vụ'], tutor: ['sparkles', 'Gia sư AI'], prompt: ['terminal', 'Prompt'], tool: ['wrench', 'Công cụ'], feedback: ['message-square-heart', 'Phản hồi'] };

  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }

  P.progress = {
    title: 'Tiến độ học tập',
    render: function () {
      const s = Store.get(), st = U.stats();
      const hasAny = s.activity.length > 0;
      const quizAvg = s.quizzes.length ? Math.round(s.quizzes.reduce(function (a, q) { return a + q.pct; }, 0) / s.quizzes.length) : null;

      // Nội dung cần cải thiện
      const improve = [];
      D.lessons.forEach(function (l) {
        const weak = D.flashcards.filter(function (f) { return f.lesson === l.id && s.cards[f.id] && s.cards[f.id].level <= 1; }).length;
        if (weak) improve.push({ icon: 'layers', text: 'Chương ' + l.chapter + ' – ' + l.title + ': ' + weak + ' flashcard còn yếu', href: '#recall--lesson--' + l.id });
      });
      const wrongBy = {};
      s.quizzes.slice(-5).forEach(function (a) { a.wrong.forEach(function (id) { const q = D.questions.find(function (x) { return x.id === id; }); if (q) wrongBy[q.lesson] = (wrongBy[q.lesson] || 0) + 1; }); });
      Object.keys(wrongBy).forEach(function (lid) { const l = U.lesson(lid); improve.push({ icon: 'clipboard-x', text: 'Chương ' + l.chapter + ': ' + wrongBy[lid] + ' câu trả lời sai trong 5 bài gần nhất', href: '#lesson--' + lid }); });
      if (st.overdue.length) improve.push({ icon: 'calendar-x', text: st.overdue.length + ' nội dung ôn tập đã quá hạn', href: '#spaced' });
      const wk = U.currentWeek();
      if (wk && wk <= 8) {
        const behind = D.weeklyPlan.slice(0, Math.min(wk, 8)).filter(function (w) { return w.lesson && !s.lessonsDone[w.lesson]; });
        if (behind.length) improve.push({ icon: 'calendar-clock', text: behind.length + ' bài học chậm so với kế hoạch tuần ' + wk, href: '#course' });
      }

      const kpis = [
        ['book-check', 'violet', 'Tỷ lệ hoàn thành bài học', Math.round(st.coursePct) + '%', st.lessonsDone + '/' + st.lessonsTotal + ' bài'],
        ['clock', 'cyan', 'Tổng thời gian học tập', U.fmtMinutes(st.focusMin), 'Tính từ phiên Pomodoro'],
        ['timer', 'cyan', 'Số phiên Pomodoro', String(st.focusCount), 'Phiên tập trung hoàn thành'],
        ['layers', 'violet', 'Flashcard đã luyện tập', String(st.cardsPracticed) + '<small>/' + D.flashcards.length + '</small>', st.cardPractice + ' lượt luyện'],
        ['clipboard-check', 'emerald', 'Kết quả kiểm tra', quizAvg == null ? '—' : quizAvg + '%', s.quizzes.length ? 'Trung bình ' + s.quizzes.length + ' lần' : 'Chưa có dữ liệu'],
        ['list-checks', 'amber', 'Nhiệm vụ đã hoàn thành', st.tasksDone + '<small>/' + st.tasksTotal + '</small>', st.tasksTotal ? Math.round(st.tasksDone / st.tasksTotal * 100) + '%' : 'Chưa có nhiệm vụ']
      ];

      return U.pageHead('Tiến độ học tập', 'Learning Analytics – mọi số liệu được tính từ hoạt động thật của bạn trên website này.', '', 'Phân tích') +
        (hasAny ? '' : U.notice('info', '<strong>Chưa có dữ liệu học tập.</strong> Hãy học một bài, hoàn thành một phiên Pomodoro, luyện flashcard hoặc làm bài kiểm tra – biểu đồ sẽ tự cập nhật.')) +
        '<section class="stats-grid six" aria-label="Chỉ số học tập">' + kpis.map(function (k) {
          return '<div class="card stat-card"><span class="stat-icon tone-' + k[1] + '">' + ic(k[0]) + '</span><span class="stat-label">' + k[2] + '</span><strong class="stat-value">' + k[3] + '</strong><span class="stat-note">' + k[4] + '</span></div>';
        }).join('') + '</section>' +
        '<div class="bento">' +
          '<section class="card b-8"><div class="card-head"><h2>' + ic('chart-line') + 'Thời gian tập trung</h2>' +
            '<div class="seg" role="group" aria-label="Xem theo"><button type="button" class="seg-btn' + (range === 'day' ? ' active' : '') + '" aria-pressed="' + (range === 'day') + '" data-action="range" data-r="day">7 ngày</button><button type="button" class="seg-btn' + (range === 'week' ? ' active' : '') + '" aria-pressed="' + (range === 'week') + '" data-action="range" data-r="week">8 tuần</button></div></div>' +
            '<div class="chart-box" id="boxLine"><canvas id="chLine" aria-label="Biểu đồ đường số phút tập trung" role="img"></canvas></div></section>' +
          '<section class="card b-4"><div class="card-head"><h2>' + ic('chart-pie') + 'Mức độ ghi nhớ</h2></div><div class="chart-box sq" id="boxDonut"><canvas id="chDonut" aria-label="Biểu đồ vòng mức độ ghi nhớ flashcard" role="img"></canvas></div></section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('chart-column') + 'Kết quả bài kiểm tra</h2><span class="muted small">10 lần gần nhất</span></div><div class="chart-box" id="boxBar"><canvas id="chBar" aria-label="Biểu đồ cột điểm bài kiểm tra" role="img"></canvas></div></section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('bar-chart-3') + 'Tiến độ theo chương</h2></div><ul class="chapter-progress">' + D.lessons.map(function (l) {
            const cards = D.flashcards.filter(function (f) { return f.lesson === l.id; });
            const known = cards.filter(function (f) { return s.cards[f.id] && s.cards[f.id].level >= 2; }).length;
            const done = !!s.lessonsDone[l.id];
            return '<li><span class="cp-name"><strong>' + l.chapter + '.</strong> ' + esc(l.title) + '</span><span class="cp-state">' + (done ? '<span class="badge badge-success">' + ic('check') + 'Đã học</span>' : '<span class="badge">Chưa học</span>') + '</span>' +
              '<span class="cp-bar">' + U.progressBar(known / cards.length * 100, 'Flashcard đã nhớ chương ' + l.chapter) + '<small>' + known + '/' + cards.length + ' thẻ đã nhớ</small></span></li>';
          }).join('') + '</ul></section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('trending-up') + 'Nội dung cần cải thiện</h2></div>' +
            (improve.length ? '<ul class="improve">' + improve.map(function (x) { return '<li><a href="' + x.href + '">' + ic(x.icon) + '<span>' + esc(x.text) + '</span>' + ic('chevron-right') + '</a></li>'; }).join('') + '</ul>'
              : U.empty('sparkles', hasAny ? 'Chưa phát hiện điểm yếu' : 'Chưa đủ dữ liệu', hasAny ? 'Tiếp tục luyện tập đều đặn nhé!' : 'Gợi ý sẽ xuất hiện khi bạn luyện flashcard và làm bài kiểm tra.')) +
          '</section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('history') + 'Lịch sử học tập</h2><span class="muted small">' + s.activity.length + ' hoạt động</span></div>' +
            (s.activity.length ? '<ul class="timeline">' + s.activity.slice(0, 15).map(function (a) { const m = ACT[a.type] || ['dot', '']; return '<li>' + ic(m[0]) + '<span><strong>' + esc(a.label) + '</strong><small>' + m[1] + ' · ' + U.fmtDateTime(a.t) + '</small></span></li>'; }).join('') + '</ul>'
              : U.empty('history', 'Chưa có hoạt động', 'Lịch sử học tập sẽ hiển thị tại đây.')) +
          '</section>' +
        '</div>';
    },
    mount: function (root) {
      const self = this;
      self.charts = [];
      root.addEventListener('click', function (e) { const b = e.target.closest('[data-action="range"]'); if (b) { range = b.dataset.r; App.rerender(); } });
      const s = Store.get();
      const noLib = typeof window.Chart === 'undefined';
      function emptyBox(id, title, text) { root.querySelector('#' + id).innerHTML = U.empty('chart-no-axes-combined', title, text); }

      // Dữ liệu đường
      const focus = s.pomo.sessions.filter(function (x) { return x.mode === 'focus'; });
      const today = Store.todayISO();
      let labels = [], values = [];
      if (range === 'day') {
        for (let i = 6; i >= 0; i--) { const d = Store.addDaysISO(today, -i); labels.push(d.slice(8, 10) + '/' + d.slice(5, 7)); values.push(focus.filter(function (x) { return Store.isoOf(new Date(x.end)) === d; }).reduce(function (a, x) { return a + x.minutes; }, 0)); }
      } else {
        const dow = (new Date().getDay() + 6) % 7, monday = Store.addDaysISO(today, -dow);
        for (let i = 7; i >= 0; i--) {
          const a = Store.addDaysISO(monday, -7 * i), b = Store.addDaysISO(a, 6);
          labels.push(a.slice(8, 10) + '/' + a.slice(5, 7));
          values.push(focus.filter(function (x) { const d = Store.isoOf(new Date(x.end)); return d >= a && d <= b; }).reduce(function (acc, x) { return acc + x.minutes; }, 0));
        }
      }
      const levels = U.stats().levels, unseen = D.flashcards.length - U.stats().cardsPracticed;
      const quizzes = s.quizzes.slice(-10);

      if (noLib) {
        ['boxLine', 'boxDonut', 'boxBar'].forEach(function (id) { emptyBox(id, 'Không tải được thư viện biểu đồ', 'Kiểm tra kết nối mạng (Chart.js tải từ CDN).'); });
        return;
      }
      const grid = cssVar('--border'), txt = cssVar('--text-3'), font = { family: 'Inter, sans-serif', size: 12 };
      Chart.defaults.color = txt; Chart.defaults.font = font;

      if (!focus.length) emptyBox('boxLine', 'Chưa có phiên Pomodoro', 'Hoàn thành một phiên tập trung để xem biểu đồ.');
      else self.charts.push(new Chart(root.querySelector('#chLine'), {
        type: 'line',
        data: { labels: labels, datasets: [{ label: 'Phút tập trung', data: values, borderColor: cssVar('--primary'), backgroundColor: cssVar('--primary-soft'), fill: true, cubicInterpolationMode: 'monotone', pointRadius: 4, pointBackgroundColor: cssVar('--primary') }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: grid }, ticks: { precision: 0 } }, x: { grid: { display: false } } } }
      }));

      if (!U.stats().cardsPracticed) emptyBox('boxDonut', 'Chưa luyện flashcard', 'Đánh giá mức độ ghi nhớ trong Active Recall.');
      else self.charts.push(new Chart(root.querySelector('#chDonut'), {
        type: 'doughnut',
        data: { labels: ['Chưa nhớ', 'Khó nhớ', 'Đã nhớ', 'Nhớ tốt', 'Chưa luyện'], datasets: [{ data: levels.concat([unseen]), backgroundColor: [cssVar('--danger'), cssVar('--warning'), cssVar('--accent'), cssVar('--success'), cssVar('--surface-2')], borderColor: cssVar('--surface'), borderWidth: 2 }] },
        options: { maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, usePointStyle: true } } } }
      }));

      if (!quizzes.length) emptyBox('boxBar', 'Chưa làm bài kiểm tra', 'Kết quả từng lần làm bài sẽ hiển thị tại đây.');
      else self.charts.push(new Chart(root.querySelector('#chBar'), {
        type: 'bar',
        data: { labels: quizzes.map(function (q, i) { return '#' + (s.quizzes.length - quizzes.length + i + 1); }),
          datasets: [{ label: 'Điểm (%)', data: quizzes.map(function (q) { return q.pct; }), backgroundColor: quizzes.map(function (q) { return q.pct >= 80 ? cssVar('--success') : q.pct >= 50 ? cssVar('--accent') : cssVar('--danger'); }), borderRadius: 8, maxBarThickness: 36 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { title: function (it) { return quizzes[it[0].dataIndex].title; }, label: function (it) { const q = quizzes[it.dataIndex]; return q.score + '/' + q.total + ' (' + q.pct + '%)'; } } } }, scales: { y: { beginAtZero: true, max: 100, grid: { color: grid } }, x: { grid: { display: false } } } }
      }));
    },
    unmount: function () { (this.charts || []).forEach(function (c) { c.destroy(); }); this.charts = []; }
  };

  /* ================================================================== */
  /* TRANG 12: PHẢN HỒI VÀ GÓP Ý                                         */
  /* ================================================================== */
  const CRITERIA = [
    ['ease', 'Mức độ dễ sử dụng'], ['ui', 'Chất lượng giao diện'], ['tutor', 'Mức độ hữu ích của gia sư AI'],
    ['methods', 'Hiệu quả của các phương pháp học tập'], ['docs', 'Chất lượng tài liệu'], ['overall', 'Trải nghiệm tổng thể']
  ];
  let fbSent = false;
  P.feedback = {
    title: 'Phản hồi và góp ý',
    render: function () {
      const s = Store.get(), form = Store.getLink('feedbackForm');
      const list = s.feedback;
      const avg = {};
      CRITERIA.forEach(function (c) { avg[c[0]] = list.length ? (list.reduce(function (a, f) { return a + f.ratings[c[0]]; }, 0) / list.length).toFixed(1) : null; });
      const scale = ['Rất kém', 'Kém', 'Bình thường', 'Tốt', 'Rất tốt'];
      return U.pageHead('Phản hồi và góp ý', 'Giúp nhóm phát triển cải thiện Marketing Learning Hub. Đánh giá từ 1 (rất kém) đến 5 (rất tốt).', '', 'Phản hồi') +
        (form
          ? '<section class="card study-bg fb-primary">' +
              '<span class="stat-icon tone-violet">' + ic('send') + '</span>' +
              '<div><h2>Gửi phản hồi cho nhóm phát triển</h2><p>Biểu mẫu Google Forms gồm 6 tiêu chí chấm từ 1 đến 5 và 2 câu hỏi mở, mất khoảng 2 phút. Biểu mẫu không thu thập email; câu trả lời đến thẳng nhóm phát triển.</p></div>' +
              '<a class="btn btn-primary" href="' + esc(form) + '" target="_blank" rel="noopener noreferrer">' + ic('external-link') + 'Gửi phản hồi qua Google Forms</a>' +
            '</section>'
          : U.notice('info', 'Phản hồi gửi bằng biểu mẫu này được <strong>lưu trên trình duyệt của bạn</strong> – nhóm phát triển không tự động nhận được. Bạn có thể xuất tệp CSV và gửi cho giảng viên/nhóm phát triển. (Đây là biểu mẫu phản hồi Marketing trên website, chưa phải Google Forms.)')) +
        '<div class="bento">' +
          '<section class="card b-8">' +
            (form ? '<div class="card-head"><h2>' + ic('notebook-pen') + 'Tự đánh giá riêng</h2><span class="badge">Chỉ lưu trên trình duyệt này</span></div><p class="muted small">Dùng phần này nếu bạn muốn ghi lại đánh giá cho riêng mình. Nhóm phát triển <strong>không</strong> nhận được nội dung ở đây; muốn góp ý cho nhóm, hãy dùng nút Google Forms ở trên.</p>' : '') +
            (fbSent ? '<div class="notice success">' + ic('heart-handshake') + '<div><strong>Cảm ơn bạn đã góp ý!</strong> Phản hồi đã được lưu. <button class="btn btn-ghost btn-sm" type="button" data-action="again">Gửi phản hồi khác</button></div></div>' :
            '<form data-form="feedback" class="fb-form" novalidate>' +
              CRITERIA.map(function (c) {
                return '<fieldset class="rating" id="fs-' + c[0] + '"><legend>' + c[1] + '</legend><div class="rating-opts">' + [1, 2, 3, 4, 5].map(function (n) {
                  return '<label><input type="radio" name="' + c[0] + '" value="' + n + '"><span title="' + scale[n - 1] + '">' + n + '</span><small>' + scale[n - 1] + '</small></label>';
                }).join('') + '</div></fieldset>';
              }).join('') +
              '<div class="field"><label for="fbLike">Điều bạn thấy hữu ích nhất</label><textarea id="fbLike" class="input" rows="2" maxlength="1000"></textarea></div>' +
              '<div class="field"><label for="fbIdea">Đề xuất cải tiến</label><textarea id="fbIdea" class="input" rows="4" maxlength="2000" placeholder="Bạn muốn website có thêm chức năng gì, hoặc thay đổi điều gì?"></textarea></div>' +
              '<p class="muted small">Không nhập họ tên, mã sinh viên hay thông tin cá nhân.</p>' +
              '<div class="btn-row">' + (form ? '<button class="btn btn-secondary" type="submit">' + ic('save') + 'Lưu đánh giá trên máy</button>' : '<button class="btn btn-primary" type="submit">' + ic('send') + 'Gửi phản hồi</button>') + '</div>' +
            '</form>') +
          '</section>' +
          '<section class="card b-4"><div class="card-head"><h2>' + ic('chart-bar') + (form ? 'Đánh giá đã lưu trên máy' : 'Phản hồi đã lưu') + '</h2><span class="muted small">' + list.length + ' lượt</span></div>' +
            (list.length ? '<ul class="avg-list">' + CRITERIA.map(function (c) { return '<li><span>' + c[1] + '</span><strong>' + avg[c[0]] + '</strong>' + U.progressBar(avg[c[0]] / 5 * 100, c[1]) + '</li>'; }).join('') + '</ul>' +
              '<button class="btn btn-secondary btn-block" type="button" data-action="csv">' + ic('download') + 'Xuất CSV</button>'
              : U.empty('message-square-heart', 'Chưa có phản hồi', 'Phản hồi bạn gửi trên trình duyệt này sẽ được tổng hợp tại đây.')) +
          '</section>' +
        '</div>';
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        if (b.dataset.action === 'again') { fbSent = false; App.rerender(); }
        if (b.dataset.action === 'csv') {
          const rows = [['thoi_gian'].concat(CRITERIA.map(function (c) { return c[0]; })).concat(['huu_ich_nhat', 'de_xuat'])];
          Store.get().feedback.forEach(function (f) { rows.push([new Date(f.t).toISOString()].concat(CRITERIA.map(function (c) { return f.ratings[c[0]]; })).concat([f.like, f.idea])); });
          const csv = '﻿' + rows.map(function (r) { return r.map(function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }).join(','); }).join('\n');
          App.download('phan-hoi-ai-learning-hub.csv', csv, 'text/csv;charset=utf-8');
        }
      });
      const f = root.querySelector('[data-form="feedback"]');
      if (f) f.addEventListener('submit', function (e) {
        e.preventDefault();
        const ratings = {}; let missing = null;
        CRITERIA.forEach(function (c) {
          const v = f.querySelector('input[name="' + c[0] + '"]:checked');
          const fs = f.querySelector('#fs-' + c[0]);
          fs.classList.toggle('invalid', !v);
          if (!v && !missing) missing = fs;
          if (v) ratings[c[0]] = Number(v.value);
        });
        if (missing) { U.toast('Vui lòng chấm điểm đủ 6 tiêu chí', 'error'); missing.querySelector('input').focus(); return; }
        Store.update(function (s) { s.feedback.push({ t: Date.now(), ratings: ratings, like: f.querySelector('#fbLike').value.trim(), idea: f.querySelector('#fbIdea').value.trim() }); });
        Store.log('feedback', 'Gửi phản hồi về website');
        fbSent = true; App.rerender(); U.toast('Đã lưu phản hồi. Cảm ơn bạn!', 'success');
      });
    }
  };

  /* ================================================================== */
  /* TRANG 13: CÀI ĐẶT GIAO DIỆN                                         */
  /* ================================================================== */
  const LINKS = [
    ['project', 'ChatGPT Project quản lý môn học', 'folder-kanban', 'https://chatgpt.com/g/g-p-…/project'],
    ['customGpt', 'Gia sư AI trên ChatGPT (Custom GPT hoặc Project)', 'bot', 'https://chatgpt.com/g/g-…'],
    ['drive', 'Google Drive tài liệu', 'hard-drive', 'https://drive.google.com/drive/folders/…'],
    ['forms', 'Google Forms bài kiểm tra', 'file-spreadsheet', 'https://forms.gle/…'],
    ['sheets', 'Google Sheets quản lý học tập', 'sheet', 'https://docs.google.com/spreadsheets/d/…'],
    ['feedbackForm', 'Google Forms phản hồi (tùy chọn)', 'message-square-heart', 'https://forms.gle/…']
  ];
  P.settings = {
    title: 'Cài đặt giao diện',
    render: function () {
      const s = Store.get(), set = s.settings;
      const themes = [['light', 'sun', 'Sáng'], ['dark', 'moon', 'Tối'], ['system', 'monitor', 'Theo hệ thống']];
      return U.pageHead('Cài đặt giao diện', 'Tùy chỉnh giao diện, liên kết bên ngoài và quản lý dữ liệu học tập trên trình duyệt này.', '', 'Cài đặt') +
        (Store.isMemoryOnly() ? U.notice('danger', 'Trình duyệt đang chặn LocalStorage (ví dụ chế độ ẩn danh nghiêm ngặt). Dữ liệu sẽ mất khi đóng trang.') : '') +
        '<div class="bento">' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('palette') + 'Giao diện</h2></div>' +
            '<fieldset class="theme-pick"><legend class="label-h">Chế độ màu</legend><div class="theme-opts">' + themes.map(function (t) {
              return '<label class="theme-opt"><input type="radio" name="theme" value="' + t[0] + '"' + (set.theme === t[0] ? ' checked' : '') + '><span>' + ic(t[1]) + t[2] + '</span></label>';
            }).join('') + '</div></fieldset>' +
            '<label class="switch"><input type="checkbox" id="setCollapse"' + (set.sidebarCollapsed ? ' checked' : '') + '><span class="switch-ui" aria-hidden="true"></span><span>Thu gọn thanh điều hướng trên máy tính</span></label>' +
            '<p class="muted small">Muốn đổi màu thương hiệu? Sửa các biến màu ở đầu tệp <code>css/styles.css</code> (xem <code>DESIGN.md</code>).</p>' +
          '</section>' +
          '<section class="card b-6"><div class="card-head"><h2>' + ic('user-round') + 'Hồ sơ học tập</h2></div>' +
            '<form data-form="profile" class="stack">' +
              '<div class="field"><label for="setName">Tên hiển thị (tùy chọn)</label><input id="setName" class="input" maxlength="40" value="' + esc(set.name) + '" placeholder="Ví dụ: Minh"><small class="muted">Chỉ dùng để chào bạn trên trang Tổng quan, không gửi đi đâu.</small></div>' +
              '<div class="field"><label for="setStart">Ngày bắt đầu học môn</label><input id="setStart" type="date" class="input" value="' + esc(set.startDate) + '"></div>' +
              '<button class="btn btn-secondary" type="submit">' + ic('save') + 'Lưu hồ sơ</button>' +
            '</form><p class="muted small">Website không có đăng nhập. Mỗi trình duyệt là một hồ sơ học tập riêng.</p>' +
          '</section>' +
          '<section class="card b-12" id="links"><div class="card-head"><h2>' + ic('link') + 'Liên kết sản phẩm bên ngoài</h2></div>' +
            '<p class="muted small">Google Drive và Google Sheets đã có tài nguyên Marketing riêng. Bài kiểm tra 36 câu và phản hồi có thể dùng ngay trên website; đây chưa phải Google Forms trực tuyến. Dán URL tài nguyên thật để thay thế; giá trị được lưu trên trình duyệt. Để mọi sinh viên dùng chung, cập nhật <code>js/config.js</code>. <a href="https://github.com/nnb200318-stack/ai-learning/blob/main/setup/marketing-google.gs" target="_blank" rel="noopener noreferrer">Bộ thiết lập tự động tạo 4 tài nguyên Google</a> · <a href="https://script.google.com/" target="_blank" rel="noopener noreferrer">Mở Google Apps Script</a>.</p>' +
            '<form data-form="links" class="links-form">' + LINKS.map(function (k) {
              const own = s.links[k[0]] || '', cfg = window.ALH_CONFIG.links[k[0]] || '';
              const fallback = (window.ALH_CONFIG.fallbackLinks || {})[k[0]] || '';
              const val = own || cfg || fallback;
              const linked = Boolean(own || cfg);
              const internal = !linked && (k[0] === 'forms' || k[0] === 'feedbackForm');
              return '<div class="link-row"><span class="link-icon">' + ic(k[2]) + '</span><div class="field grow"><label for="ln-' + k[0] + '">' + k[1] + ' ' + (linked ? '<span class="badge badge-success">' + ic('check') + (own ? 'Đã cấu hình' : 'Từ config.js') + '</span>' : (internal ? '<span class="badge">Dùng ngay trên website</span>' : '<span class="badge">Link mặc định – chưa có tài nguyên riêng</span>')) + '</label>' +
                '<input id="ln-' + k[0] + '" type="url" class="input" inputmode="url" placeholder="' + esc(cfg || fallback || k[3]) + '" value="' + esc(own) + '"' + (cfg && !own ? ' data-cfg="' + esc(cfg) + '"' : '') + '></div>' +
                (val ? '<a class="btn btn-ghost btn-sm" href="' + esc(val) + '" target="_blank" rel="noopener noreferrer">' + ic('external-link') + 'Mở thử</a>' : '<button class="btn btn-ghost btn-sm" type="button" disabled>' + ic('external-link') + 'Mở thử</button>') + '</div>';
            }).join('') +
              '<div class="btn-row"><button class="btn btn-primary" type="submit">' + ic('save') + 'Lưu liên kết</button></div></form>' +
            '<details class="access-check"><summary>' + ic('shield-check') + 'Danh sách kiểm tra quyền truy cập trước khi công khai</summary><ol>' +
              '<li>Mở từng liên kết trong cửa sổ ẩn danh (không đăng nhập) để xem sinh viên có truy cập được không.</li>' +
              '<li>Google Drive / Sheets: đặt chia sẻ “Bất kỳ ai có đường liên kết – Người xem”, không cấp quyền chỉnh sửa.</li>' +
              '<li>Google Forms: tắt yêu cầu đăng nhập nếu không cần, không thu thập email nếu không cần.</li>' +
              '<li>ChatGPT Project / Custom GPT: kiểm tra chế độ chia sẻ (ai có liên kết đều dùng được) và nội dung tài liệu đã tải lên.</li>' +
              '<li>Không đưa tài liệu có thông tin cá nhân của sinh viên vào thư mục công khai.</li></ol></details>' +
          '</section>' +
          '<section class="card b-12"><div class="card-head"><h2>' + ic('database') + 'Dữ liệu học tập</h2></div>' +
            U.notice('info', 'Toàn bộ tiến độ (bài đã học, Pomodoro, flashcard, lịch ôn, bài kiểm tra, phản hồi) <strong>chỉ được lưu trong LocalStorage của trình duyệt hiện tại</strong>. Dữ liệu không tự đồng bộ giữa các thiết bị và sẽ mất nếu bạn xóa dữ liệu trình duyệt. Hãy xuất tệp sao lưu định kỳ.') +
            '<div class="btn-row">' +
              '<button class="btn btn-secondary" type="button" data-action="export">' + ic('download') + 'Xuất dữ liệu (JSON)</button>' +
              '<label class="btn btn-secondary" for="importFile">' + ic('upload') + 'Nhập dữ liệu</label><input type="file" id="importFile" accept="application/json,.json" class="sr-only">' +
              '<button class="btn btn-danger" type="button" data-action="reset">' + ic('trash-2') + 'Xóa toàn bộ dữ liệu</button>' +
            '</div>' +
          '</section>' +
        '</div>';
    },
    mount: function (root) {
      root.addEventListener('change', function (e) {
        const t = e.target;
        if (t.name === 'theme') { Store.update(function (s) { s.settings.theme = t.value; }); App.applyTheme(); U.toast('Đã đổi giao diện', 'success'); }
        if (t.id === 'setCollapse') { Store.update(function (s) { s.settings.sidebarCollapsed = t.checked; }); App.applySidebar(); }
        if (t.id === 'importFile' && t.files[0]) {
          const reader = new FileReader();
          reader.onload = function () {
            U.confirm('Nhập dữ liệu?', 'Dữ liệu hiện tại trên trình duyệt này sẽ được thay thế bằng nội dung tệp.', 'Nhập', true).then(function (ok) {
              if (!ok) return;
              try { Store.importJSON(reader.result); App.applyTheme(); App.applySidebar(); U.toast('Đã nhập dữ liệu', 'success'); App.rerender(); }
              catch (err) { U.toast(err.message || 'Tệp không hợp lệ', 'error'); }
            });
          };
          reader.readAsText(t.files[0]);
          t.value = '';
        }
      });
      root.addEventListener('submit', function (e) {
        const f = e.target;
        if (f.dataset.form === 'profile') {
          e.preventDefault();
          Store.update(function (s) { s.settings.name = f.querySelector('#setName').value.trim(); s.settings.startDate = f.querySelector('#setStart').value; });
          App.updateHeader(); U.toast('Đã lưu hồ sơ', 'success');
        }
        if (f.dataset.form === 'links') {
          e.preventDefault();
          let bad = null; const out = {};
          LINKS.forEach(function (k) {
            const inp = f.querySelector('#ln-' + k[0]), v = inp.value.trim();
            inp.classList.remove('invalid'); inp.removeAttribute('aria-invalid');
            if (v && (!U.isValidUrl(v) || !/^https:\/\//i.test(v))) { inp.classList.add('invalid'); inp.setAttribute('aria-invalid', 'true'); if (!bad) bad = inp; }
            out[k[0]] = v;
          });
          if (bad) { U.toast('Đường dẫn phải bắt đầu bằng https://', 'error'); bad.focus(); return; }
          Store.update(function (s) { s.links = out; });
          U.toast('Đã lưu liên kết', 'success'); App.rerender();
        }
      });
      root.addEventListener('click', function (e) {
        const b = e.target.closest('[data-action]');
        if (!b || b.disabled) return;
        const a = b.dataset.action;
        if (a === 'export') App.download('ai-learning-hub-du-lieu-' + Store.todayISO() + '.json', Store.exportJSON(), 'application/json');
        if (a === 'reset') {
          U.confirm('Xóa toàn bộ dữ liệu?', 'Mọi tiến độ học tập, nhiệm vụ, lịch ôn, kết quả kiểm tra và cài đặt trên trình duyệt này sẽ bị xóa vĩnh viễn. Không thể hoàn tác.', 'Xóa vĩnh viễn', true).then(function (ok) {
            if (!ok) return;
            Store.reset(); App.applyTheme(); App.applySidebar(); App.updateHeader(); U.toast('Đã xóa dữ liệu', 'success'); App.rerender();
          });
        }
      });
    }
  };
})(window.Pages);
