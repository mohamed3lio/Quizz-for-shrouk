/* ============================================================
   Quizz for shrouk — مختبر كاد: محرك الأسئلة
   نفس ميكانيكا مادة الميكروبروسيسور: تختار، تعرف على طول صح ولا غلط،
   ولو غلطت بتشوف الصح وليه. السؤال اللي فيه رسمة بيعرض الرسمة فوقه
   وبتتفتح في تاب لوحدها لو عايز تزوّم.
   الأسئلة المفتوحة (اكتب الخطوات) بتعرض نموذج الإجابة وتقيّم نفسك.
   ============================================================ */
(function () {
  'use strict';

  var D = window.CAD_DATA || { title: 'مختبر كاد', sets: [], questions: [] };
  var QS = D.questions || [];
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var ar = function (n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); };
  var STORE = 'qfs:wrong:cad';
  var IMG = 'images/cad/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var panel = $('#quiz'), result = $('#qzResult');
  if (!panel) return;

  var elQ = $('#qzQ'), elOpts = $('#qzOpts'), elFb = $('#qzFb'),
      elNext = $('#qzNext'), elProg = $('#qzProg'), elSet = $('#qzSet'),
      elFill = $('#qzFill'), elBody = $('#qzBody'), elFig = $('#qzFig');

  var state = { order: [], i: 0, answers: [], answered: false, mode: 'all', set: null };

  /* ---------- storage ---------- */
  function wrongIds() {
    try { var v = JSON.parse(localStorage.getItem(STORE) || '[]'); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  function setWrong(ids) { try { localStorage.setItem(STORE, JSON.stringify(ids)); } catch (e) {} }
  function addWrong(id) { var w = wrongIds(); if (w.indexOf(id) < 0) { w.push(id); setWrong(w); } }
  function dropWrong(id) { setWrong(wrongIds().filter(function (x) { return x !== id; })); }

  /* ---------- helpers ---------- */
  function shuffle(a) {
    var x = a.slice();
    for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = x[i]; x[i] = x[j]; x[j] = t; }
    return x;
  }
  function pool(mode, setId) {
    if (mode === 'wrong') {
      var w = wrongIds();
      return QS.filter(function (q) { return w.indexOf(q.id) > -1; });
    }
    if (setId) return QS.filter(function (q) { return q.set === setId; });
    return QS.slice();
  }
  function setName(id) {
    var s = (D.sets || []).filter(function (x) { return x.id === id; })[0];
    return s ? s.name : '';
  }
  function toastMsg(msg, bad) {
    var t = $('#toast'), tx = $('#toastText');
    if (!t || !tx) return;
    tx.textContent = msg;
    t.classList.toggle('bad', !!bad);
    t.classList.add('show');
    clearTimeout(toastMsg._t);
    toastMsg._t = setTimeout(function () { t.classList.remove('show'); }, 4200);
  }
  function lock(on) { document.body.classList.toggle('lock', !!on); }
  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- figure ---------- */
  function figure(q) {
    var icon = q.kind === 'icon';
    elFig.innerHTML = '';
    elFig.className = 'qz-fig' + (icon ? ' icon' : '');
    elFig.hidden = !q.img;
    if (!q.img) return;
    var a = document.createElement('a');
    a.className = 'qz-figa';
    a.href = IMG + q.img;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', icon ? 'افتح أيقونة الأمر بحجم أكبر' : 'افتح الرسمة بحجم أكبر');
    var im = document.createElement('img');
    im.src = IMG + q.img;
    im.alt = icon ? 'أيقونة أمر في سوليد وركس' : 'رسمة السؤال';
    im.loading = 'lazy';
    a.appendChild(im);
    elFig.appendChild(a);
    elFig.appendChild(mk('span', 'qz-fighint', icon ? 'دوس على الأيقونة تفتحها أكبر' : 'دوس على الرسمة تفتحها أكبر'));
  }

  /* ---------- open / close ---------- */
  function open(mode, setId) {
    state.mode = mode || 'all';
    state.set = setId || null;
    var list = pool(state.mode, state.set);
    if (!list.length) {
      toastMsg(state.mode === 'wrong'
        ? 'لسه ما فيش أسئلة غلطت فيها. خلّص جولة الأول.'
        : 'الأسئلة لسه ما وصلتش.', true);
      return;
    }
    state.order = state.mode === 'random' ? shuffle(list) : list;
    state.i = 0;
    state.answers = [];
    elSet.textContent = setName(state.set) || D.title || 'مختبر كاد';
    result.classList.remove('open');
    result.setAttribute('aria-hidden', 'true');
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    lock(true);
    render();
  }

  function close() {
    panel.classList.remove('open');
    result.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    result.setAttribute('aria-hidden', 'true');
    lock(false);
  }

  /* ---------- render ---------- */
  function render() {
    var q = state.order[state.i];
    state.answered = false;
    figure(q);
    elQ.textContent = q.q;
    elProg.textContent = 'سؤال ' + ar(state.i + 1) + ' من ' + ar(state.order.length);
    elFill.style.width = (state.i / state.order.length * 100) + '%';
    elFb.textContent = '';
    elFb.className = 'qz-fb';
    elNext.disabled = true;
    elNext.textContent = state.i === state.order.length - 1 ? 'النتيجة' : 'التالي';
    elBody.scrollTop = 0;
    elOpts.innerHTML = '';
    elOpts.className = 'qz-opts' + (q.type === 'tf' ? ' tf' : '') + (q.type === 'open' ? ' open' : '');

    if (q.type === 'mcq') {
      var keys = ['أ', 'ب', 'ج', 'د'];
      q.opts.forEach(function (text, idx) {
        var b = mk('button', 'qz-opt');
        b.type = 'button';
        b.setAttribute('data-i', idx);
        b.appendChild(mk('span', 'k', keys[idx] || String(idx + 1)));
        b.appendChild(mk('span', 't', text));
        b.addEventListener('click', function () { answer(idx); });
        elOpts.appendChild(b);
      });
    } else if (q.type === 'tf') {
      [['صح', 1], ['غلط', 0]].forEach(function (pair) {
        var b = mk('button', 'qz-opt tfbtn');
        b.type = 'button';
        b.setAttribute('data-i', pair[1]);
        b.appendChild(mk('span', 'k', pair[1] ? 'T' : 'F'));
        b.appendChild(mk('span', 't', pair[0]));
        b.addEventListener('click', function () { answer(pair[1]); });
        elOpts.appendChild(b);
      });
    } else {
      var rev = mk('button', 'btn warm qz-reveal', 'اعرض نموذج الإجابة');
      rev.type = 'button';
      rev.addEventListener('click', function () { reveal(q, rev); });
      elOpts.appendChild(rev);
    }
    var first = $('.qz-opt', elOpts) || $('.qz-reveal', elOpts);
    if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------- answer ---------- */
  function answer(idx) {
    if (state.answered) return;
    state.answered = true;
    var q = state.order[state.i];
    var ok = idx === q.a;
    state.answers.push({ id: q.id, pick: idx, ok: ok });

    $$('.qz-opt', elOpts).forEach(function (b) {
      var i = +b.getAttribute('data-i');
      b.disabled = true;
      if (i === q.a) b.classList.add('ok');
      else if (i === idx) b.classList.add('bad');
      else b.classList.add('dim');
    });

    if (ok) {
      dropWrong(q.id);
      elFb.className = 'qz-fb ok';
      elFb.textContent = 'صح.';
    } else {
      addWrong(q.id);
      elFb.className = 'qz-fb bad';
      var label = q.type === 'tf' ? (q.a ? 'صح' : 'غلط') : q.opts[q.a];
      elFb.innerHTML = 'غلط. الصح: <b></b>';
      $('b', elFb).textContent = label;
    }
    if (q.why) elFb.appendChild(mk('span', 'why', ' ' + q.why));
    elNext.disabled = false;
    elNext.focus({ preventScroll: true });
    scrollToFb();
  }

  /* ---------- open item: reveal, then grade yourself ---------- */
  function reveal(q, btn) {
    btn.remove();
    var box = mk('div', 'qz-model');
    box.appendChild(mk('p', 'lbl', 'نموذج الإجابة'));
    box.appendChild(mk('p', 'ans', q.ans));
    elOpts.appendChild(box);

    var grade = mk('div', 'qz-grade');
    var yes = mk('button', 'btn warm', 'عرفتها');
    var no = mk('button', 'btn ghost', 'ما عرفتهاش');
    yes.type = 'button'; no.type = 'button';
    yes.addEventListener('click', function () { selfGrade(q, true); });
    no.addEventListener('click', function () { selfGrade(q, false); });
    grade.appendChild(yes); grade.appendChild(no);
    elOpts.appendChild(grade);
  }

  function selfGrade(q, ok) {
    if (state.answered) return;
    state.answered = true;
    state.answers.push({ id: q.id, pick: ok ? 1 : 0, ok: ok, open: true });
    $$('.qz-grade .btn', elOpts).forEach(function (b) { b.disabled = true; });
    if (ok) { dropWrong(q.id); elFb.className = 'qz-fb ok'; elFb.textContent = 'تمام، عدّيها.'; }
    else { addWrong(q.id); elFb.className = 'qz-fb bad'; elFb.textContent = 'راجعها من الرسمة تاني، وهتلاقيها في المراجعة.'; }
    elNext.disabled = false;
    elNext.focus({ preventScroll: true });
    scrollToFb();
  }

  function next() {
    if (!state.answered) return;
    if (state.i >= state.order.length - 1) { finish(); return; }
    state.i++;
    render();
  }

  /* بعد ما تجاوب، ودّي العين على التصحيح والخطوات */
  function scrollToFb() {
    try {
      var top = elFb.offsetTop - 90;
      if (elBody.scrollHeight > elBody.clientHeight) elBody.scrollTop = Math.max(0, top);
    } catch (e) {}
  }

  /* ---------- result ---------- */
  function finish() {
    var total = state.order.length;
    var right = state.answers.filter(function (a) { return a.ok; }).length;
    var pct = total ? Math.round(right / total * 100) : 0;

    $('#qzPct').textContent = ar(pct) + '٪';
    $('#qzRing').style.setProperty('--p', pct);
    $('#qzRCount').textContent = ar(right) + ' من ' + ar(total);

    var title, line;
    if (pct === 100) { title = 'كاملة.'; line = 'كل حاجة صح. جرّب جولة تانية بالترتيب العشوائي عشان تتأكد إنها مش حفظ.'; }
    else if (pct >= 80) { title = 'تمام.'; line = 'أغلبها صح. راجع اللي غلطت فيه مرة وخلاص.'; }
    else if (pct >= 60) { title = 'كويس.'; line = 'عدّيها، بس اللي غلطت فيه محتاج تفتح الرسمة وتعيدها بإيدك في سوليد وركس.'; }
    else if (pct >= 40) { title = 'محتاجة مراجعة.'; line = 'نصها تقريبًا غلط. خد نوع واحد من الأسئلة (خطوات أو أوامر) وراجع بعده.'; }
    else { title = 'نبدأ من الأول.'; line = 'خد أسئلة الأوامر الأول، وبعدين ارجع لأسئلة الخطوات.'; }
    $('#qzRTitle').textContent = title;
    $('#qzRLine').textContent = line;

    var wrap = $('#qzWrong');
    wrap.innerHTML = '';
    var missed = state.answers.filter(function (a) { return !a.ok; });
    missed.forEach(function (a) {
      var q = state.order.filter(function (x) { return x.id === a.id; })[0];
      if (!q) return;
      var d = mk('div', 'qz-w');
      d.appendChild(mk('p', 'qt', q.q));
      if (q.img) {
        var f = mk('div', 'qz-wfig');
        var im = document.createElement('img');
        im.src = IMG + q.img; im.alt = ''; im.loading = 'lazy';
        f.appendChild(im);
        d.appendChild(f);
      }
      if (q.type === 'open') {
        d.appendChild(mk('p', 'right', 'الإجابة النموذجية: ' + q.ans));
      } else {
        var yours = q.type === 'tf' ? (a.pick ? 'صح' : 'غلط') : q.opts[a.pick];
        var rightTxt = q.type === 'tf' ? (q.a ? 'صح' : 'غلط') : q.opts[q.a];
        d.appendChild(mk('p', 'mine', 'إجابتك: ' + yours));
        d.appendChild(mk('p', 'right', 'الصح: ' + rightTxt));
        if (q.why) d.appendChild(mk('p', 'why', q.why));
      }
      wrap.appendChild(d);
    });

    var retry = $('#qzRetryWrong');
    retry.hidden = missed.length === 0;
    retry.textContent = 'راجع اللي غلطت فيه (' + ar(missed.length) + ')';

    elFill.style.width = '100%';
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    result.classList.add('open');
    result.setAttribute('aria-hidden', 'false');
  }

  /* ---------- wiring ---------- */
  elNext.addEventListener('click', next);
  $('#qzClose').addEventListener('click', close);
  $('#qzRClose').addEventListener('click', close);
  $('#qzRestart').addEventListener('click', function () { open(state.mode, state.set); });
  $('#qzRetryWrong').addEventListener('click', function () { open('wrong'); });

  document.addEventListener('keydown', function (e) {
    if (!panel.classList.contains('open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key >= '1' && e.key <= '4' && !state.answered) {
      var b = $$('.qz-opt', elOpts)[+e.key - 1];
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    }
    if (e.key === 'Enter' && state.answered) { e.preventDefault(); next(); }
  });

  $$('[data-mode]').forEach(function (b) {
    b.addEventListener('click', function () {
      open(b.getAttribute('data-mode') || 'all', b.getAttribute('data-set') || null);
    });
  });
})();
