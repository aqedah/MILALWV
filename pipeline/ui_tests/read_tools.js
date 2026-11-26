// 연구 · 읽는 도구(2026-11-26, CBSR 체험판 책머리 6–11쪽) 검증. 쓰기: node read_tools.js <스크린샷 폴더>
const { chromium, devices } = require('playwright'); const OUT = (process.argv[2] || '.') + '/'; const R = []; const ok = (n, c, info = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (info ? ' — ' + info : ''));
(async () => { const br = await chromium.launch(); const c = await br.newContext({ ...devices['Pixel 5'] }); await c.addInitScript(() => { try { localStorage.setItem('milal-tut-seen', '1'); localStorage.removeItem('milal-rtab'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); const W = ms => pg.waitForTimeout(ms);
  await pg.goto('http://localhost:8765/index.html'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 });
  const at = async (b, ch) => { await pg.evaluate(async ([b, ch]) => { await loadBook(b); setRange({ b, c1: ch, c2: ch }); view.st.mode = 'start'; view.st.rtab = 'flow'; view.st.rtSide = null; view.st.rtOpen = null; view.st.rtFrame = false; render(); }, [b, ch]); await W(300); };
  await pg.click('.bnav [data-nav="research"]'); await at(32, 1);
  const a = await pg.evaluate(() => ({ n1: RT_STORY.length, n2: RT_TALK.length, gen: document.querySelector('.rtgh b').textContent, note: (document.querySelector('.rtgnote') || {}).textContent, side: view.st.rtSide, rows: [...document.querySelectorAll('.rtrow .rtnm b')].map(b => b.textContent), chipG: [...document.querySelectorAll('.rtcg')].map(b => b.textContent), mini: document.querySelectorAll('.rmini .rtile').length }));
  ok('도구 22가지(이야기 11·대화 11), 책 이름 그대로', a.n1 === 11 && a.n2 === 11 && a.rows.join('|') === '열쇠말|반복|점층|대조|틀|전형장면|전환|속마음|침묵|생략|아이러니', JSON.stringify(a.rows));
  ok('요나 1장: 장르 "이야기 · 예언" + 요나서 덧붙임, 이야기 쪽부터, 손에 드는 도구를 장르별로', a.gen === '이야기 · 예언' && /요나서는 예언서/.test(a.note) && a.side === 'story' && a.chipG.join('|') === '이야기|예언', JSON.stringify(a));
  ok('앱이 찾아 주는 것: 반복·화자·장면·전환·인물 5칸', a.mini === 5);
  await pg.click('[data-rtopen="word"]'); await W(300);
  const b = await pg.evaluate(() => ({ side: view.st.rtSide, open: [...document.querySelectorAll('.rtrow[open]')].map(d => d.dataset.rtk), body: document.querySelector('.rtrow[open] .rtbody').textContent }));
  ok('"말씀 공식" 칩 → 대화 쪽으로 바뀌고 그 도구가 펼쳐짐(설명·표시·보기 책 그대로)', b.side === 'talk' && b.open.join() === 'word' && /정해진 표현입니다/.test(b.body) && /형광펜으로 칠합니다/.test(b.body) && /출 12:1/.test(b.body), JSON.stringify(b).slice(0, 200));
  await pg.click('[data-rtapp="word:1"]'); await pg.waitForFunction(() => view.st.qres && !view.st.qres.loading, null, { timeout: 30000 }); await W(300);
  const q = await pg.evaluate(() => ({ mode: view.st.mode, ui: view.st.qui, n: view.st.qres.n, from: (document.querySelector('.rtfrom') || {}).textContent, t: qCurrentText() }));
  ok('"여호와께서 이같이 말씀하시되" 찾기 → 합친 검색 화면(카드), 요나 1장 범위, 읽는 도구에서 왔다는 표시', q.mode === 'query' && q.ui === 'card' && /lex=KH/.test(q.t) && /읽는 도구/.test(q.from || ''), JSON.stringify(q));
  await pg.click('#rtBack'); await W(300); ok('"← 읽는 도구로" 돌아오면 그 도구가 펼쳐진 채', await pg.evaluate(() => view.st.mode === 'start' && !!document.querySelector('.rtrow[data-rtk="word"][open]')));
  // 틀: 처음과 끝 맞대기
  await at(19, 8); const g8 = await pg.evaluate(() => document.querySelector('.rtgh b').textContent);
  await pg.click('[data-rtside="story"]'); await W(200); await pg.click('.rtrow[data-rtk="frame"] summary'); await pg.click('[data-rtapp="frame:0"]'); await W(300);
  const f = await pg.evaluate(() => ({ items: [...document.querySelectorAll('.rtfl li')].map(l => l.textContent) }));
  ok('시편 8편(장르 노래): [ ] 틀 — 처음 두 절과 끝 두 절에 함께 나오는 낱말에 "여호와·주·이름·온 땅·아름답다"', g8 === '노래' && ['여호와', '주', '이름'].every(w => f.items.some(x => x.includes(w))), JSON.stringify(f.items));
  await (await pg.$('.rtrow[data-rtk="frame"]')).screenshot({ path: OUT + 'rt_frame_ps8.png' });
  await pg.click('.rtfl .qlink'); await W(400); ok('맞댄 낱말의 절을 누르면 본문으로', await pg.evaluate(() => view.st.mode === 'verse' && view.st.R.b === 19));
  // 장르 판정
  const gs = await pg.evaluate(() => [[1, 1], [2, 15], [2, 20], [3, 10], [18, 3], [27, 2], [27, 8], [23, 1], [22, 1], [4, 1]].map(([b, c]) => rtGenres({ b, c1: c, c2: c }).gs.join('·')));
  ok('장르: 창=이야기, 출15=이야기·노래, 출20=율법, 레10=이야기, 욥=지혜, 단2=이야기, 단8=묵시, 사1=예언, 아가=노래, 민=이야기·율법', gs.join('|') === '이야기|이야기·노래|율법|이야기|지혜|이야기|묵시|예언|노래|이야기·율법', gs.join('|'));
  // 보기 절 열기(한국어 절 번호): 시 8:9 → BHSA 8:10
  await at(32, 1); await pg.click('[data-rtside="story"]'); await pg.click('.rtrow[data-rtk="frame"] summary'); await W(100); await pg.click('[data-rtgo="19:8:8:9"]'); await W(500);
  const v = await pg.evaluate(() => { const x = SD.V[view.st.rv]; return { mode: view.st.mode, b: x[0], kc: x[1], kv: x[2] }; });
  ok('"시 8:9 열기" → 개역 절 번호 그대로 시편 8:9', v.mode === 'verse' && v.b === 19 && v.kc === 8 && v.kv === 9, JSON.stringify(v));
  // 멀리 보기
  await at(1, 15); const far = await pg.evaluate(() => { document.querySelector('.rtfar').open = true; return [...document.querySelectorAll('.rtfar .rtg b')].map(b => b.textContent).join('|'); });
  ok('멀리 보기: 인용·약속·주제·모형·성취', far === '인용|약속|주제|모형|성취', far);
  ok('페이지 오류 없음', errs.length === 0, errs.join(' | '));
  console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length}/${R.length} PASS`); await br.close(); })();
