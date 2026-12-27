/* daehwajimun — English test page logic (quiz + chat-history file). Uses engine.js (classify/analyze), types32.js + en/data.js */
(function () {
  var $ = function (s) { return document.querySelector(s); }, esc = DJ.esc, L = window.DJEN;
  var G = 'm'; try { G = localStorage.getItem('dj_gender') || 'm'; } catch (e) {}
  var Q = L.Q, VAL = [0, 20, 40, 60, 80, 100], ans = [], qi = 0, fieldIdx = -1;
  function tr(n, m) { try { DJ.track(n, Object.assign({ lang: 'en' }, m || {})); } catch (e) {} }

  function view(id) { ['start', 'quiz', 'filebox', 'loading', 'result'].forEach(function (k) { $('#' + k).hidden = k !== id; }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function setG(g) { G = g; try { localStorage.setItem('dj_gender', g); } catch (e) {} [].forEach.call(document.querySelectorAll('[data-g]'), function (b) { b.setAttribute('aria-pressed', b.dataset.g === g ? 'true' : 'false'); }); [].forEach.call(document.querySelectorAll('img[data-pt]'), function (im) { im.src = '/assets/p/' + (im.dataset.small ? 's/' : '') + im.dataset.pt + '-' + g + '.webp'; }); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) { setG(b.dataset.g); tr('gender_pick', { g: b.dataset.g }); } });
  setG(G);

  function drawQ() {
    $('#qbar').style.width = (qi / (Q.length + 1) * 100) + '%';
    $('#qnum').textContent = (qi + 1) + ' / ' + (Q.length + 1);
    $('#qback').style.visibility = qi ? 'visible' : 'hidden';
    if (qi < Q.length) {
      $('#qbody').innerHTML = '<p class="qtext">' + esc(Q[qi][1]) + '</p><div class="scale" role="group" aria-label="How true is this for you?">' +
        VAL.map(function (v, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + (ans[qi] === i) + '" aria-label="' + ['Not at all', 'No', 'Slightly no', 'Slightly yes', 'Yes', 'Very much'][i] + '"></button>'; }).join('') +
        '</div><div class="slab"><b>Not true</b><b>True</b></div>';
    } else {
      $('#qbody').innerHTML = '<p class="qtext">What do you ask AI about most?</p><div class="fields">' +
        L.TOPICS.map(function (t, i) { return '<button type="button" data-f="' + i + '">' + esc(t) + '</button>'; }).join('') + '<button type="button" data-f="-1">Hard to say</button></div>';
    }
  }
  $('#qbody').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v != null) {
      ans[qi] = +b.dataset.v;
      [].forEach.call(this.querySelectorAll('[data-v]'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      setTimeout(function () { qi++; drawQ(); }, 180);
    } else if (b.dataset.f != null) { fieldIdx = +b.dataset.f; finishQuiz(); }
  });
  $('#qback').addEventListener('click', function () { if (qi > 0) { qi--; drawQ(); } });
  $('#qquit').addEventListener('click', function () { view('start'); });
  $('#goQuiz').addEventListener('click', function () { ans = []; qi = 0; drawQ(); view('quiz'); tr('quiz_start'); });

  function finishQuiz() {
    var s = {}, ev = {};
    Q.forEach(function (q, i) { s[q[0]] = VAL[ans[i] == null ? 2 : ans[i]]; ev[q[0]] = 'Your answer: "' + q[1] + '"'; });
    var brevity = s.brevity; delete s.brevity;
    var tt = fieldIdx >= 0 ? TOPICS[fieldIdx] : null;
    var a = { N: 0, C: 0, s: s, ev: ev, ghost: 0, brevity: brevity, topTopic: tt, topicCnt: {}, spanDays: 0 };
    tr('quiz_done', { field: fieldIdx });
    show({ source: 'Quiz answers', a: a, c: classify(a), method: 'quiz', field: fieldIdx });
  }

  /* chat-history file */
  var pending = null;
  $('#goFile').addEventListener('click', function () { view('filebox'); tr('file_open'); });
  $('#fileBack').addEventListener('click', function () { view('start'); });
  function showErr(m) { var e = $('#err'); e.textContent = m; e.hidden = !m; }
  async function readFile(file) {
    var name = (file.name || '').toLowerCase();
    if (name.endsWith('.zip')) {
      if (typeof JSZip === 'undefined') throw new Error("Couldn't load the ZIP reader. Please unzip it and drop in conversations.json only.");
      var zip = await JSZip.loadAsync(file);
      var paths = Object.keys(zip.files).filter(function (p) { return /(^|\/)conversations[^/]*\.json$/i.test(p); });
      if (!paths.length) throw new Error("Couldn't find conversations.json in the ZIP. Please check that it's a ChatGPT or Claude export.");
      var all = [];
      for (var i = 0; i < paths.length; i++) all = all.concat(toArray(JSON.parse(await zip.files[paths[i]].async('string'))));
      return all;
    }
    if (!name.endsWith('.json')) throw new Error('Only ZIP or JSON files can be used.');
    try { return toArray(JSON.parse(await file.text())); }
    catch (e) { throw new Error('"' + file.name + '" has no conversations in it. Choose conversations.json from the same folder, or drop in the downloaded ZIP as-is.'); }
  }
  async function handle(files) {
    showErr(''); tr('file_pick', { files: files.length });
    try {
      var data = [];
      for (var i = 0; i < files.length; i++) data = data.concat(await readFile(files[i]));
      var ex = extract(data);
      if (!ex.convs.length) throw new Error("Couldn't find any messages you sent. Please check that the file was exported from ChatGPT or Claude.");
      var a = analyze(ex.convs);
      pending = { source: ex.source + ' chat history', a: a, c: classify(a), method: 'file' };
      tr('file_ok', { n: Math.min(a.N, 99999) });
      var pv = $('#preview'); pv.hidden = false;
      pv.innerHTML = '<div class="facts"><div>Source<b>' + esc(ex.source) + '</b></div><div>Conversations<b>' + a.C.toLocaleString('en') + '</b></div><div>Messages you sent<b>' + a.N.toLocaleString('en') + '</b></div></div><div class="row" style="margin-top:12px"><button class="btn" type="button" id="seeRes">See my result</button></div>';
      $('#seeRes').onclick = function () { show(pending); };
    } catch (e) { pending = null; tr('file_err', { why: String(e && e.message || '').slice(0, 40) }); showErr(e && e.message && /[a-z]/i.test(e.message) && !/[가-힣]/.test(e.message) ? e.message : "Couldn't read the file. Please drop in the ZIP exported from ChatGPT or Claude."); }
  }
  $('#file').addEventListener('change', function (e) { var fs = [].slice.call(e.target.files || []); if (fs.length) handle(fs); e.target.value = ''; });
  var drop = document.querySelector('.drop');
  ['dragenter', 'dragover'].forEach(function (n) { drop.addEventListener(n, function (e) { e.preventDefault(); }); });
  drop.addEventListener('drop', function (e) { e.preventDefault(); var fs = e.dataTransfer ? [].slice.call(e.dataTransfer.files || []) : []; if (fs.length) handle(fs); });

  /* result */
  var AXN = L.AXN;
  function show(p) { view('loading'); setTimeout(function () { render(p); view('result'); }, 1300); }
  function mbtiLines(m, c, r) {
    var pairs = [
      { same: (m[1] === 'N') === (c.code[1] === 'E'), yes: m[1] === 'N' ? 'Intuitive (N), and with AI you dig into principles and possibilities — an Explorer.' : 'Sensing (S), and with AI you go straight for usable results — an Actor.', no: m[1] === 'N' ? "Intuitive (N), yet with AI you want results first — an Actor." : 'Sensing (S), yet with AI you keep asking why and how — an Explorer.' },
      { same: (m[2] === 'F') === (c.code[3] === 'H'), yes: m[2] === 'F' ? 'Feeling (F), and you show your heart to AI too.' : 'Thinking (T), and you keep it strictly business with AI.', no: m[2] === 'F' ? 'Feeling (F), yet with AI you set feelings aside and stick to business.' : 'Thinking (T), yet with AI you share your feelings and jokes.' },
      { same: (m[3] === 'J') === (r === 'C'), yes: m[3] === 'J' ? 'Judging (J), and you use AI steadily every day.' : 'Perceiving (P), and you use AI in bursts when needed.', no: m[3] === 'J' ? 'Judging (J), yet you use AI in bursts.' : 'Perceiving (P), yet AI is the one thing you use steadily every day.' }
    ];
    var n = pairs.filter(function (x) { return x.same; }).length;
    return '<b>' + m + ' · ' + n + ' of 3 match</b><ul style="margin:6px 0 0;padding-left:18px;font-size:14px">' + pairs.map(function (x) { return '<li>' + (x.same ? 'Same · ' + x.yes : 'Different · ' + x.no) + '</li>'; }).join('') + '</ul><small style="color:var(--mist-2)">Extraversion/Introversion (E/I) can\'t be seen in one-on-one chats with AI, so it isn\'t compared.</small>';
  }
  function render(p) {
    var a = p.a, c = p.c, code = c.code5, t = T32[code], m = T32[t.match] || null;
    try { localStorage.setItem('dj_last_code', code); } catch (e) {}
    tr('result_real', { method: p.method, code: code, g: G });
    var axes = c.axes.map(function (x) {
      var left = x.value >= 50, pct = left ? x.value : 100 - x.value;
      return '<div class="ax"><span class="l ' + (left ? 'on' : '') + '">' + AXN[x.left] + ' ' + x.left + '</span><span class="bar"><i style="' + (left ? 'left:0;width:' + x.value + '%;background:var(--gold)' : 'right:0;width:' + (100 - x.value) + '%;background:#8a7fd1') + '"></i></span><span class="' + (left ? '' : 'on') + '">' + x.right + ' ' + AXN[x.right] + '</span><small>' + AXN[left ? x.left : x.right] + ' ' + pct + '%</small></div>';
    }).join('');
    var dna = '';
    if (p.method === 'file') {
      var groups = {}; STAT_DEFS.forEach(function (d) { var g = L.GROUP[d.group] || d.group; (groups[g] = groups[g] || []).push(d); });
      dna = '<details class="rbox dna"><summary>See all 20 chat-DNA scores</summary>' + Object.keys(groups).map(function (g) {
        return '<p style="margin:10px 0 2px;font-weight:700;color:var(--teal);font-size:13px">' + g + '</p>' + groups[g].map(function (d) { var v = a.s[d.key]; return '<div class="stat"><span>' + (L.STAT[d.key] || d.key) + '</span><span class="sb"><i style="width:' + v + '%"></i></span><span>' + v + '</span></div>'; }).join('');
      }).join('') + '</details>';
    }
    var share = 'My AI personality is ' + code + ' · ' + t.name + '\n"' + t.tag + '"\nTry it → daehwajimun.com/en/\n#AIpersonality';
    $('#result').innerHTML =
      '<article class="rcard"><div class="rpt"><img data-pt="' + code + '" src="/assets/p/' + code + '-' + G + '.webp" alt="' + esc(t.name) + '"><div class="gsw"><button type="button" data-g="m" aria-pressed="' + (G === 'm') + '">Male</button><button type="button" data-g="f" aria-pressed="' + (G === 'f') + '">Female</button></div></div>' +
      '<div class="rbody"><span class="rk">My AI personality · ' + (p.method === 'file' ? esc(p.source) + ' · ' + a.N.toLocaleString('en') + ' messages' : 'quiz answers') + '</span><div class="rcode">' + c.code + '<span>-' + c.rhythm + '</span></div><h1 class="rname">' + esc(t.name) + '</h1><p class="rtag">' + esc(t.tag) + '</p><div class="axes">' + axes + '</div></div></article>' +
      '<div class="rgrid">' +
        '<div class="rbox"><span class="ic">How you use AI</span><p>' + esc(t.how) + '</p></div>' +
        '<div class="rbox"><span class="ic">Strength</span><p>' + esc(t.strong) + '</p></div>' +
        '<div class="rbox"><span class="ic">Watch out for</span><p>' + esc(t.care) + '</p></div>' +
        (m ? '<div class="rbox"><span class="ic">Best match</span><a class="mate" href="/en/types/#' + t.match + '"><img data-pt="' + t.match + '" data-small="1" src="/assets/p/s/' + t.match + '-' + G + '.webp" alt=""><span><b>' + esc(m.name) + '</b><small>' + t.match + ' · ' + esc(m.tag) + '</small></span></a></div>' : '') +
        '<div class="rbox"><span class="ic">Compare with MBTI</span><p>Compare your everyday self (MBTI) with your self in front of AI.</p><select id="mbti" aria-label="My MBTI"><option value="">Choose my MBTI</option>' + ['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'].map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select><div id="mbtiOut"></div></div>' +
        '<div class="rbox report"><span class="ic">Coming soon</span><h3>Detailed report (PDF, 6 pages)</h3><ul><li>What each of your 20 scores means</li><li>How your AI habits fit 24 jobs</li><li>Types you click with and types you clash with</li></ul><p style="font-size:13.5px;color:var(--mist-2)">The English report is on its way.</p></div>' +
        '<div class="rbox"><span class="ic">Share</span><p class="share-t" id="shareT"></p><div class="row"><button class="btn" id="shareBtn" type="button">Share</button><button class="btn ghost" id="copyBtn" type="button">Copy text</button></div><small id="copyMsg" style="color:var(--mist-2)"></small></div>' +
        (p.method === 'quiz' ? '<div class="rbox"><span class="ic">More accurate</span><p>Quiz answers show how you see yourself. Your AI chat history counts what you actually said.</p><div class="row"><button class="btn ghost" type="button" id="toFile">Try again with chat history</button></div></div>' : '') +
      '</div>' + dna +
      '<div class="row" style="justify-content:center;margin-top:20px"><button class="btn ghost" type="button" id="again">Start over</button><a class="btn ghost" href="/en/types/">See all 32 types</a></div>';
    $('#shareT').textContent = share;
    $('#mbti').addEventListener('change', function () { var v = this.value; $('#mbtiOut').innerHTML = v ? mbtiLines(v, c, c.rhythm) : ''; tr('mbti_select', { m: v, code: code }); });
    $('#copyBtn').addEventListener('click', function () { tr('share_copy', { method: p.method }); if (navigator.clipboard) navigator.clipboard.writeText(share).then(function () { $('#copyMsg').textContent = 'Copied.'; }); });
    $('#shareBtn').addEventListener('click', function () { tr('share_copy', { method: p.method, native: !!navigator.share }); if (navigator.share) navigator.share({ title: 'My AI personality ' + code, text: share, url: 'https://daehwajimun.com/en/types/#' + code }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(share).then(function () { $('#copyMsg').textContent = 'Copied. Paste it to share.'; }); });
    $('#again').addEventListener('click', function () { view('start'); });
    if ($('#toFile')) $('#toFile').addEventListener('click', function () { view('filebox'); });
  }

  /* link answers (Claude plugin): /en/test/?a=21 digits(0-5)&f=topic(0-11)&g=m|f&m=MBTI */
  (function () {
    var p = new URLSearchParams(location.search), a = p.get('a') || '';
    if (!/^[0-5]{21}$/.test(a)) return;
    ans = a.split('').map(Number);
    var fi = p.get('f'); fieldIdx = /^\d{1,2}$/.test(fi || '') && +fi < 12 ? +fi : -1;
    if (p.get('g') === 'f' || p.get('g') === 'm') setG(p.get('g'));
    var m = (p.get('m') || '').toUpperCase();
    tr('quiz_link', { src: (p.get('src') || '').replace(/[^\w-]/g, '').slice(0, 20) });
    finishQuiz();
    if (/^[EI][NS][FT][JP]$/.test(m)) setTimeout(function () { var s = $('#mbti'); if (s) { s.value = m; s.dispatchEvent(new Event('change')); } }, 1500);
  })();
})();
