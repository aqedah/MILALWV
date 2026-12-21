// 2026-12-21 실제 사이트 점검에서 찾은 버그: 좁히기 안 됨·용례가 검색 범위를 바꿈·휴대전화 '뒤로'가 앱을 나감, 그리고 '맞은 자리'→'왜 찾혔나'. 쓰기: node range_back_1221.js
const { chromium, devices } = require('playwright'); const R = []; const ok = (n, c, info = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (info ? ' — ' + info : ''));
(async () => { const br = await chromium.launch(); const c = await br.newContext({ ...devices['iPhone 13'] }); await c.addInitScript(() => { try { localStorage.setItem('milal-tut-seen', '1'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); const W = ms => pg.waitForTimeout(ms);
  await pg.goto('http://localhost:8765/index.html'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 });
  const scope = () => pg.evaluate(() => (document.querySelector('.qscope') || {}).textContent || '');
  // 1. 구약 전체로 넓혔다가 장 고르기로 34장 → 좁혀짐
  await pg.evaluate(async () => { await loadBook(18); setRange({ b: 18, c1: 32, c2: 37 }); const S = view.st; S.wide = false; S.mode = 'query'; S.rmode = 'query'; S.qui = 'card'; S.qc = qcNew('word'); qcSync(); S.qres = null; render(); });
  await pg.click('.bnav [data-nav="research"]'); await W(300);
  await pg.evaluate(() => { const S = view.st; S.mode = 'query'; S.rmode = 'query'; render(); }); await W(200);
  await pg.click('#sAddr'); await W(300); await pg.click('#sheetRoot >> text=구약 전체 — 39권'); await W(300);
  const s1 = await scope(); await pg.click('#sAddr'); await W(300); await pg.click('#sheetRoot >> text=다른 책·장 고르기…'); await W(400);
  await pg.click('button:text-is("34")'); await pg.click('button:text-is("34")'); await pg.click('#pkGo'); await W(500);
  const s2 = await scope(); const st2 = await pg.evaluate(() => ({ R: view.st.R, wide: view.st.wide, mode: view.st.mode }));
  ok('구약 전체 → 장 고르기 34장 → "찾는 곳은 현재 욥기 34장"(구약 전체가 꺼짐)', /구약 전체/.test(s1) && /욥기 34장/.test(s2) && !st2.wide && st2.R.c1 === 34, s1 + ' → ' + s2 + ' ' + JSON.stringify(st2));
  // 2. 낱말 용례를 보고 와도 검색 범위는 그대로
  await pg.evaluate(() => { setRange({ b: 18, c1: 32, c2: 37 }); view.st.wide = false; render(); });
  await pg.click('.bnav [data-nav="text"]'); await W(400);
  await pg.evaluate(() => { const S = view.st; S.mode = 'verse'; S.vc = 34; render(); }); await W(300);
  const li = await pg.evaluate(() => SD.L.findIndex(x => x[1] === 'YDQ['));
  await pg.evaluate(li => wordFromText(li), li); await W(800);
  const w = await pg.evaluate(() => ({ mode: view.st.mode, wide: view.st.wide, wwide: view.st.wwide, sp: stSpans(), lead: (document.body.innerText.match(/구약 전체에서 [0-9]+번/) || [''])[0] }));
  ok('낱말 용례: 구약 전체로 보이지만(구약 전체에서 41번) 검색 스위치(S.wide)는 안 켜짐', w.mode === 'word' && w.sp === null && w.wide === false && /41번/.test(w.lead), JSON.stringify(w));
  await pg.evaluate(() => { const S = view.st; S.fromText = null; S.mode = 'query'; S.rmode = 'query'; render(); }); await W(300);
  ok('용례를 본 뒤 문법 검색 → 찾는 곳은 그대로 욥기 32–37장', /욥기 32–37장/.test(await scope()), await scope());
  // 2-1. 용례 화면의 '이 범위 / 구약 전체'는 용례에만
  await pg.evaluate(li => { const S = view.st; S.mode = 'word'; S.lex = li; render(); }, li); await W(300);
  const hasSeg = await pg.evaluate(() => !!document.querySelector('[data-swide=""]'));
  if (hasSeg) { await pg.click('[data-swide=""]'); await W(300); }
  const w2 = await pg.evaluate(() => ({ sp: JSON.stringify(stSpans()), wide: view.st.wide, wwide: view.st.wwide }));
  ok('용례 화면에서 "이 범위"를 고르면 용례만 좁혀지고 검색 스위치는 그대로', !hasSeg || (w2.sp !== 'null' && w2.wwide === false && w2.wide === false), JSON.stringify(w2));
  // 3. 휴대전화 '뒤로': 본문 → 용례 → 다른 책 절 → 뒤로 → 용례 → 뒤로 → 본문(앱 안에 머묾)
  await pg.evaluate(() => { const S = view.st; setRange({ b: 18, c1: 34, c2: 34 }); S.mode = 'verse'; S.vc = 34; S.rv = SD.ref.get ? null : null; render(); }); await W(300);
  await pg.click('.bnav [data-nav="text"]'); await W(300);
  await pg.evaluate(li => { view.st.wwide = true; wordFromText(li); }, li); await W(800);
  const gv = await pg.evaluate(() => { const vi = SD.V.findIndex(x => x[0] === 1 && x[1] === 38 && x[2] === 26); gotoVerse(vi); return vi; }); await W(600);
  const at1 = await pg.evaluate(() => ({ mode: view.st.mode, R: view.st.R, h: history.state }));
  await pg.goBack(); await W(800);
  const at2 = await pg.evaluate(() => ({ mode: view.st.mode, url: location.href }));
  await pg.goBack(); await W(800);
  const at3 = await pg.evaluate(() => ({ mode: view.st.mode, R: view.st.R, url: location.href })).catch(() => ({ left: true }));
  ok('창 38:26을 연 뒤 휴대전화 "뒤로" → 낱말 용례로', at1.mode === 'verse' && at1.R.b === 1 && at2.mode === 'word', JSON.stringify({ at1, at2 }));
  ok('한 번 더 "뒤로" → 읽던 욥 34장 본문으로(앱을 나가지 않음)', !at3.left && at3.mode === 'verse' && at3.R.b === 18 && /localhost/.test(at3.url), JSON.stringify(at3));
  // 3-1. 앱의 돌아가기 단추를 써도 같은 곳 · 그 뒤 '뒤로'가 헛돌지 않음
  await pg.evaluate(li => { view.st.wwide = true; wordFromText(li); }, li); await W(600);
  await pg.evaluate(() => { const vi = SD.V.findIndex(x => x[0] === 1 && x[1] === 38 && x[2] === 26); gotoVerse(vi); }); await W(600);
  const sb = await pg.$('#sBack'); if (sb) { await sb.click(); await W(800); }
  const at4 = await pg.evaluate(() => ({ mode: view.st.mode, h: history.state }));
  ok('앱의 "← 낱말 검색으로 돌아가기" → 용례(기록도 함께 되돌림)', !!sb && at4.mode === 'word' && !(at4.h && at4.h.milal === 'back'), JSON.stringify(at4));
  // 4. '맞은 자리' → '왜 찾혔나'
  await pg.evaluate(async () => { const S = view.st; S.fromText = null; setRange({ b: 18, c1: 38, c2: 42 }); S.wide = false; S.mode = 'query'; S.rmode = 'query'; S.qui = 'card'; S.qc = qcNew('clause'); S.qc.ws = [{ c: { lex: 'JHWH/' } }, { c: { lex: '>MR[' } }]; qcSync(); S.qres = null; render(); });
  await pg.click('.bnav [data-nav="research"]'); await W(300); await pg.evaluate(() => { const S = view.st; S.mode = 'query'; S.rmode = 'query'; render(); qExec(); }); await W(1500); await pg.evaluate(() => render()); await W(300);
  const btn = await pg.evaluate(() => (document.querySelector('[data-qwhy]') || {}).textContent);
  await pg.evaluate(() => document.querySelector('[data-qwhy]').click()); await W(300);
  const why = await pg.evaluate(() => document.querySelector('.qwhy:not([hidden])').innerText);
  ok('결과 단추 "왜 찾혔나" — 풀이 "이 절이 결과에 든 까닭", 묶음·w1·"이름 붙인 관계" 같은 말 없음', btn === '왜 찾혔나' && /이 절이 결과에 든 까닭/.test(why) && !/묶음|이름 붙인 관계|w1/.test(why), why.slice(0, 160));
  ok('페이지 오류 없음', errs.length === 0, errs.join(' | '));
  console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length}/${R.length} PASS`); await br.close(); })();
