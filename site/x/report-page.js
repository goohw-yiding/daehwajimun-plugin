/* 정밀 리포트 결제 페이지: 결과 받기 → 포트원 결제(결과를 결제 건에 함께 맡김) → 서버 확인 → PDF 만들기
   다른 기기에서는 결제할 때 넣은 휴대폰 번호 + 이메일로 주문을 찾아 다시 받는다. */
(function () {
  // 포트원 설정. CHANNEL_KEY는 KG이니시스 심사가 끝나 대화지문 채널이 생기면 채운다.
  var PORTONE = {
    storeId: 'store-239d2baf-1c79-4b00-b0d4-e0990ff55beb',
    channelKey: '',
    // 결제사 심사용 KG이니시스 테스트 채널(실제 청구 없음). 진짜 채널이 생기면 channelKey가 먼저 쓰인다.
    testChannelKey: 'channel-key-214316b8-5a98-427f-99d0-6de45c737fc7',
    price: 2900,
    orderName: '대화 지문 정밀 리포트 PDF'
  };
  var $ = function (s) { return document.querySelector(s); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function track(n, m) { try { window.DJ && DJ.track(n, m); } catch (e) {} }
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function digits(v) { return String(v || '').replace(/\D/g, ''); }

  /* 결과 읽기: 주소의 ?r=… (플러그인·결과 화면에서 넘어옴) 또는 이 브라우저에 저장된 마지막 결과 */
  function decode(r) {
    try {
      var j = JSON.parse(decodeURIComponent(escape(atob(r.replace(/-/g, '+').replace(/_/g, '/')))));
      if (!j || !Array.isArray(j.s) || j.s.length !== 20) return null;
      return j;
    } catch (e) { return null; }
  }
  function encode(j) {
    return btoa(unescape(encodeURIComponent(JSON.stringify({ s: j.s, b: j.b, g: j.g, m: j.m || '', f: j.f || '', k: j.k || 'quiz' })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  // 견본 결과: 테스트를 안 한 사람(결제사 심사 담당자 포함)도 주문·결제 화면까지 볼 수 있게
  var SAMPLE = { s: [72, 38, 64, 55, 81, 47, 59, 66, 43, 70, 52, 61, 35, 77, 58, 49, 68, 44, 63, 56], b: 50, g: 'f', m: '', f: '', k: 'quiz', sample: 1 };
  var qs = new URLSearchParams(location.search);
  var input = qs.get('r') ? decode(qs.get('r')) : null;
  if (input) ls('dj_report_input', input); else input = ls('dj_report_input');
  if (!input && qs.get('sample') === '1') input = SAMPLE;
  function isTestMode() { return !PORTONE.channelKey && !!PORTONE.testChannelKey; }

  function toResult(inp) {
    var s = {};
    STAT_DEFS.forEach(function (d, i) { s[d.key] = Math.max(0, Math.min(100, Math.round(+inp.s[i] || 0))); });
    var c = classify({ s: s, brevity: inp.b == null ? 50 : +inp.b, ghost: 0, topTopic: null, topicCnt: {} });
    return { code5: c.code5, code: c.code, rhythm: c.rhythm, axes: c.axes, s: s, g: inp.g === 'f' ? 'f' : 'm', method: inp.k === 'file' ? 'file' : 'quiz', mbti: /^[EI][NS][FT][JP]$/.test(inp.m || '') ? inp.m : '', field: inp.f || '' };
  }

  // 이 브라우저에서 산 리포트: [{id, r}] — 결과(r)마다 따로 산다
  function paidList() { var l = ls('dj_paid') || []; return l.filter(function (x) { return x && x.id && x.r; }); }
  function addPaid(id, r) { var l = paidList().filter(function (x) { return x.id !== id; }); l.push({ id: id, r: r }); ls('dj_paid', l); }
  function ownedFor(inp) { if (!inp) return null; var r = encode(inp); var hit = paidList().filter(function (x) { return x.r === r; }); return hit.length ? hit[hit.length - 1] : null; }

  function setMsg(msg, cls) { var m = $('#msg'); if (m) { m.textContent = msg || ''; m.className = 'rp-msg ' + (cls || ''); } }

  function draw(msg, cls) {
    var area = $('#buyArea');
    if (!input) {
      area.innerHTML = '<h3 style="margin:0 0 6px">먼저 무료 테스트를 해 주세요</h3><p>리포트는 내 테스트 결과로 만들어집니다. 테스트를 마치고 결과 화면의 「정밀 리포트 받기」를 누르면 이 자리에 내 결과가 나타납니다.</p><div class="row"><a class="btn" href="/jimun/">무료 AI 성격 테스트 하기 (3분)</a><button class="btn ghost" id="smp" type="button">견본 결과로 주문·결제 화면 보기</button></div><p class="rp-msg" id="msg"></p>';
      $('#smp').onclick = function () { input = SAMPLE; track('report_click', { stage: 'sample' }); draw(); };
      if (msg) setMsg(msg, cls);
      return;
    }
    var r = toResult(input), t = T32[r.code5];
    var me = '<div class="rp-me"><img src="/assets/p/s/' + r.code5 + '-' + r.g + '.webp" alt=""><div><small style="color:var(--mist-2)">' + (input.sample ? '견본 결과 (테스트를 하면 내 결과로 바뀝니다)' : '리포트로 만들 내 결과') + '</small><br><b>' + esc(r.code5) + ' · ' + esc(t.name) + '</b><br><small>' + esc(t.tag) + '</small></div></div>';
    var owned = ownedFor(input);
    if (owned) {
      area.innerHTML = me + '<p class="rp-msg ok">결제가 확인된 리포트입니다. 주문번호 ' + esc(owned.id) + '</p><div class="row"><button class="btn" id="dl" type="button">PDF 내려받기</button><a class="btn ghost" href="/jimun/">다시 테스트하기</a></div><p class="rp-msg" id="msg"></p>';
      $('#dl').onclick = function () { make(r, owned.id); };
    } else {
      var ready = !!(PORTONE.channelKey || PORTONE.testChannelKey);
      area.innerHTML = me +
        '<div class="rp-form">' +
        '<label>이름<input id="bn" autocomplete="name" maxlength="20"></label>' +
        '<label>휴대폰 번호<input id="bp" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-0000-0000"></label>' +
        '<label>이메일<input id="be" type="email" autocomplete="email" maxlength="80"></label>' +
        '<div class="rp-order"><b>주문 상품</b> 대화 지문 정밀 리포트 PDF (A4 6쪽) · 1개<br><b>결제 금액</b> 2,900원 (부가세 포함, 배송비 없음)<br><b>제공 방법·기간</b> 결제 확인 즉시 PDF로 제공 · 내려받은 PDF는 기간 제한 없이 볼 수 있고, 「구매한 리포트 다시 받기」는 구매일로부터 5년간 이용할 수 있습니다.<br><b>결제 수단</b> 신용·체크카드 (KG이니시스)</div>' +
        '<p class="rp-note">결제사(KG이니시스)가 결제에 꼭 받는 정보입니다. 휴대폰 번호와 이메일은 <b>다른 기기에서 리포트를 다시 받을 때</b>도 씁니다.</p>' +
        '</div>' +
        '<label class="rp-agree"><input type="checkbox" id="agree"> <span>주문 내용(정밀 리포트 PDF, 2,900원)을 확인했으며, 디지털 콘텐츠 특성상 PDF를 내려받은 뒤에는 단순 변심 환불이 제한된다는 <a href="/refund/" target="_blank">환불 규정</a>과 <a href="/terms/" target="_blank">이용약관</a>, 결제 정보 처리(<a href="/privacy/" target="_blank">개인정보 처리방침</a>)에 동의합니다.</span></label>' +
        '<div class="row"><button class="btn" id="pay" type="button"' + (ready ? '' : ' disabled') + '>2,900원 결제하고 PDF 받기</button></div>' +
        (ready ? (isTestMode() ? '<p class="rp-msg">지금은 결제사 심사를 위한 <b>테스트 결제창</b>이 열립니다. 실제 카드 청구는 되지 않으며, 테스트 결제 뒤에는 견본 리포트가 내려받아집니다.</p>' : '') : '<p class="rp-msg">카드 결제는 결제사 심사가 끝나는 대로 열립니다. 조금만 기다려 주세요.</p>') +
        '<p class="rp-msg" id="msg"></p>';
      if (ready) $('#pay').onclick = function () { pay(r); };
    }
    if (msg) setMsg(msg, cls);
  }

  function buyer() {
    var n = ($('#bn').value || '').trim(), p = digits($('#bp').value), e = ($('#be').value || '').trim();
    if (!n) return { err: '이름을 넣어 주세요.' };
    if (!/^01\d{8,9}$/.test(p)) return { err: '휴대폰 번호를 확인해 주세요. (예: 010-1234-5678)' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return { err: '이메일 주소를 확인해 주세요.' };
    return { n: n, p: p, e: e };
  }

  async function pay(r) {
    var b = buyer();
    if (b.err) { setMsg(b.err, 'err'); return; }
    if (!$('#agree').checked) { setMsg('주문 내용과 환불 규정에 동의해 주세요.', 'err'); return; }
    if (!window.PortOne) { setMsg('결제창을 불러오지 못했습니다. 새로고침 뒤 다시 시도해 주세요.', 'err'); return; }
    var paymentId = 'dj-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    ls('dj_pending', paymentId);
    track('report_click', { stage: 'pay', code: r.code5 });
    $('#pay').disabled = true; setMsg('결제창을 여는 중…');
    try {
      var res = await PortOne.requestPayment({
        storeId: PORTONE.storeId, channelKey: PORTONE.channelKey || PORTONE.testChannelKey, paymentId: paymentId,
        orderName: PORTONE.orderName, totalAmount: PORTONE.price, currency: 'CURRENCY_KRW', payMethod: 'CARD',
        customer: { fullName: b.n, phoneNumber: b.p, email: b.e },
        customData: JSON.stringify({ r: encode(input) }),
        redirectUrl: location.origin + '/report/'
      });
      if (res && res.code) { // 사용자가 닫았거나 실패
        $('#pay').disabled = false;
        setMsg(res.code === 'FAILURE_TYPE_PG' || !res.message ? '결제가 완료되지 않았습니다. 다시 시도해 주세요.' : '결제가 완료되지 않았습니다: ' + res.message, 'err');
        track('report_click', { stage: 'fail', why: String(res.code).slice(0, 40) });
        return;
      }
      if (isTestMode()) { // 테스트 결제: 서버 확인 없이 견본 리포트만 준다(실제 결과 리포트는 진짜 결제로만)
        ls('dj_pending', null); track('report_click', { stage: 'test_paid' });
        draw('테스트 결제가 완료됐습니다(실제 청구 없음). 주문번호 ' + paymentId + ' — 견본 리포트를 만듭니다…', 'ok');
        make(toResult(SAMPLE), paymentId); return;
      }
      await confirm(paymentId);
    } catch (e) { $('#pay').disabled = false; setMsg('결제 중 문제가 생겼습니다. 잠시 뒤 다시 시도해 주세요.', 'err'); }
  }

  // 서버가 돌려준 결과(r)로만 PDF를 만든다 — 결제한 그 결과의 리포트가 나온다
  async function confirm(paymentId) {
    setMsg('결제를 확인하는 중…');
    try {
      var rsp = await fetch('/api/verify/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId: paymentId }) });
      var j = await rsp.json();
      var inp = j && j.ok && decode(j.r);
      if (inp) {
        input = inp; ls('dj_report_input', inp);
        addPaid(paymentId, encode(inp)); ls('dj_pending', null);
        track('report_click', { stage: 'paid' });
        draw('결제가 확인됐습니다. 주문번호 ' + paymentId + ' — PDF를 만드는 중입니다…', 'ok');
        make(toResult(inp), paymentId);
      } else {
        draw('결제를 확인하지 못했습니다(' + (j && j.status || '확인 실패') + '). 결제가 됐다면 주문번호 ' + paymentId + '를 고객센터로 알려 주세요.', 'err');
      }
    } catch (e) { draw('결제 확인 서버에 연결하지 못했습니다. 주문번호 ' + paymentId + '를 적어 두시고 잠시 뒤 새로고침해 주세요.', 'err'); }
  }

  async function make(r, paymentId, msgEl) {
    var say = function (t, c) { var m = msgEl || $('#msg'); if (m) { m.textContent = t; m.className = 'rp-msg ' + (c || ''); } };
    say('PDF를 만드는 중… (10초쯤 걸립니다)');
    try {
      var d = new Date();
      var b64 = await DJReport.buildPdf({ code5: r.code5, code: r.code, rhythm: r.rhythm, axes: r.axes, s: r.s, g: r.g, method: r.method, mbti: r.mbti, field: r.field, date: d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.' },
        function (i, n) { say('PDF를 만드는 중… ' + i + ' / ' + n); });
      var a = document.createElement('a'); a.href = 'data:application/pdf;base64,' + b64; a.download = 'AI성격리포트_' + r.code5 + '.pdf';
      document.body.appendChild(a); a.click(); a.remove();
      say(APP ? 'PDF 저장을 시도했습니다. ' + APPNAME + ' 안에서는 저장이 안 될 수 있으니, 파일이 안 보이면 위 「기본 브라우저에서 열기」나 「링크 복사」로 바깥 브라우저에서 이 페이지를 열고 「구매한 리포트 다시 받기」로 받아 주세요.' + (paymentId ? ' 주문번호 ' + paymentId : '') : 'PDF를 내려받았습니다.' + (paymentId ? ' 주문번호 ' + paymentId : '') + ' · 다른 기기에서는 아래 「구매한 리포트 다시 받기」로 받을 수 있습니다.', APP ? '' : 'ok');
      track('report_view', { stage: 'pdf', code: r.code5 });
    } catch (e) { say('PDF를 만들지 못했습니다. 새로고침 뒤 다시 눌러 주세요.', 'err'); }
  }

  /* 다른 기기에서 다시 받기: 휴대폰 번호 + 이메일 → 주문 찾기 */
  function drawFind() {
    var buy = $('#buy'); if (!buy || $('#find')) return;
    var sec = document.createElement('section');
    sec.className = 'rp-box rp-find'; sec.id = 'find';
    sec.innerHTML = '<h3 style="margin:0 0 6px">구매한 리포트 다시 받기</h3>' +
      '<p class="rp-note">다른 휴대폰·컴퓨터에서도 받을 수 있습니다. 결제할 때 넣은 휴대폰 번호와 이메일을 넣어 주세요.</p>' +
      '<div class="rp-form"><label>휴대폰 번호<input id="fp" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-0000-0000"></label>' +
      '<label>이메일<input id="fe" type="email" autocomplete="email" maxlength="80"></label></div>' +
      '<div class="row"><button class="btn ghost" id="fbtn" type="button">주문 찾기</button></div><p class="rp-msg" id="fmsg"></p><div id="flist"></div>';
    buy.parentNode.insertBefore(sec, buy.nextSibling);
    $('#fbtn').onclick = find;
  }
  async function find() {
    var fm = $('#fmsg'), list = $('#flist');
    var p = digits($('#fp').value), e = ($('#fe').value || '').trim();
    list.innerHTML = '';
    if (!/^01\d{8,9}$/.test(p)) { fm.className = 'rp-msg err'; fm.textContent = '휴대폰 번호를 확인해 주세요.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { fm.className = 'rp-msg err'; fm.textContent = '이메일 주소를 확인해 주세요.'; return; }
    fm.className = 'rp-msg'; fm.textContent = '주문을 찾는 중…'; $('#fbtn').disabled = true;
    try {
      var rsp = await fetch('/api/verify/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'lookup', phone: p, email: e }) });
      var j = await rsp.json();
      $('#fbtn').disabled = false;
      if (!j || !j.ok) { fm.className = 'rp-msg err'; fm.textContent = j && j.status === 'NOT_CONFIGURED' ? '아직 결제가 열리지 않아 조회할 주문이 없습니다.' : '주문을 찾지 못했습니다. 잠시 뒤 다시 시도해 주세요.'; return; }
      var items = (j.items || []).map(function (x) { var inp = decode(x.r); return inp ? { id: x.paymentId, at: x.paidAt, inp: inp } : null; }).filter(Boolean);
      if (!items.length) { fm.className = 'rp-msg err'; fm.textContent = '이 휴대폰 번호와 이메일로 결제한 리포트가 없습니다. 결제할 때 넣은 정보인지 확인해 주세요. 계속 안 되면 고객센터 010-2623-6907로 연락 주세요.'; return; }
      fm.className = 'rp-msg ok'; fm.textContent = '구매한 리포트 ' + items.length + '건을 찾았습니다.';
      list.innerHTML = items.map(function (x, i) {
        var r = toResult(x.inp), t = T32[r.code5], d = x.at ? new Date(x.at) : null;
        return '<div class="rp-me rp-item"><img src="/assets/p/s/' + r.code5 + '-' + r.g + '.webp" alt=""><div style="flex:1"><b>' + esc(r.code5) + ' · ' + esc(t.name) + '</b><br><small>' + (d ? d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '. 결제 · ' : '') + '주문번호 ' + esc(x.id) + '</small><br><button class="btn" type="button" data-i="' + i + '">PDF 내려받기</button><p class="rp-msg" id="im' + i + '"></p></div></div>';
      }).join('');
      [].forEach.call(list.querySelectorAll('button[data-i]'), function (b) {
        b.onclick = function () { var x = items[+b.getAttribute('data-i')]; addPaid(x.id, encode(x.inp)); make(toResult(x.inp), x.id, $('#im' + b.getAttribute('data-i'))); };
      });
      track('report_view', { stage: 'lookup', n: items.length });
    } catch (err) { $('#fbtn').disabled = false; fm.className = 'rp-msg err'; fm.textContent = '조회 서버에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'; }
  }

  var st = document.createElement('style');
  st.textContent = '.rp-form{display:grid;gap:10px;margin:14px 0 4px}.rp-form label{display:grid;gap:4px;font-size:14px;font-weight:600}.rp-form input{font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;width:100%;box-sizing:border-box}.rp-note{font-size:13px;color:var(--mist-2);margin:4px 0}.rp-find{background:#fff}.rp-item{margin-top:14px;align-items:flex-start}.rp-item .btn{margin-top:8px}.rp-order{margin:14px 0 6px;padding:12px 14px;border-radius:12px;background:#fff;border:1px solid var(--line);font-size:14px;line-height:1.75}.rp-order b{display:inline-block;min-width:96px;color:#b4541b}.rp-inapp{margin:0 0 16px;padding:14px;border-radius:12px;background:#fff3e0;border:1px solid #f3c08d;font-size:14px;line-height:1.6}';
  document.head.appendChild(st);

  /* 카카오톡·인스타 등 앱 안 브라우저: PDF 저장(data/blob 내려받기)이 막히므로 바깥 브라우저로 내보낸다 */
  var UA = navigator.userAgent || '';
  var APP = /KAKAOTALK/i.test(UA) ? 'kakao' : /\sLine\//.test(UA) ? 'line' : /Instagram/i.test(UA) ? 'insta' : /FBAN|FBAV|FB_IAB/.test(UA) ? 'fb' : /NAVER\(inapp|DaumApps|everytimeApp|BAND\//i.test(UA) ? 'etc' : '';
  var IOS = /iPhone|iPad|iPod/i.test(UA), ANDROID = /Android/i.test(UA);
  var APPNAME = { kakao: '카카오톡', line: '라인', insta: '인스타그램', fb: '페이스북', etc: '이 앱' }[APP];
  function outUrl() {
    var u = new URL(location.href);
    if (input && !u.searchParams.get('r')) u.searchParams.set('r', encode(input));
    return u.toString();
  }
  function openOutside() {
    var u = outUrl();
    if (APP === 'kakao') location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(u);
    else if (APP === 'line') location.href = u + (u.indexOf('?') < 0 ? '?' : '&') + 'openExternalBrowser=1';
    else if (ANDROID) { var x = new URL(u); location.href = 'intent://' + x.host + x.pathname + x.search + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(u) + ';end'; }
  }
  function drawEscape() {
    if (!APP || $('#inapp')) return;
    var canJump = APP === 'kakao' || APP === 'line' || ANDROID;
    var box = document.createElement('div');
    box.id = 'inapp'; box.className = 'rp-inapp';
    box.innerHTML = '<b>' + APPNAME + ' 안에서는 PDF가 저장되지 않을 수 있어요.</b><br>' +
      (canJump ? '아래 버튼으로 ' + (IOS ? 'Safari' : '크롬 같은 기본 브라우저') + '에서 열어 주세요. 내 결과도 그대로 넘어갑니다.' :
        '오른쪽 위 <b>···</b>(또는 공유 버튼)을 눌러 <b>「Safari로 열기」</b>를 골라 주세요. 아니면 링크를 복사해 Safari에 붙여 넣어도 됩니다.') +
      '<div class="row" style="margin-top:10px">' + (canJump ? '<button class="btn" id="goOut" type="button">기본 브라우저에서 열기</button>' : '') +
      '<button class="btn ghost" id="copyOut" type="button">링크 복사</button></div><p class="rp-msg" id="outMsg"></p>';
    var buy = $('#buy'); buy.insertBefore(box, buy.firstChild);
    if (canJump) $('#goOut').onclick = function () { track('report_click', { stage: 'inapp_out', app: APP }); openOutside(); };
    $('#copyOut').onclick = function () {
      var u = outUrl(), m = $('#outMsg');
      var done = function () { m.className = 'rp-msg ok'; m.textContent = '링크를 복사했습니다. 브라우저 주소창에 붙여 넣어 주세요.'; };
      try { navigator.clipboard.writeText(u).then(done, function () { m.textContent = u; }); } catch (e) { m.textContent = u; }
    };
  }

  draw();
  drawFind();
  drawEscape();
  // 카카오톡·라인은 바로 바깥 브라우저로 내보낸다 (한 번만; 결제 후 돌아온 화면에서는 하지 않는다)
  try {
    if ((APP === 'kakao' || APP === 'line') && !qs.get('paymentId') && !sessionStorage.getItem('dj_out')) {
      sessionStorage.setItem('dj_out', '1'); track('report_view', { stage: 'inapp_auto', app: APP }); openOutside();
    }
  } catch (e) {}
  // 모바일 결제는 결제사 화면을 다녀온 뒤 ?paymentId=… 로 돌아온다
  var back = qs.get('paymentId');
  if (back) {
    if (qs.get('code')) draw('결제가 완료되지 않았습니다' + (qs.get('message') ? ': ' + qs.get('message') : '.'), 'err');
    else confirm(back);
  }
})();
