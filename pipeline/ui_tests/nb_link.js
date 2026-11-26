// 2026-11-27 연구 노트 다시 켜고 읽는 도구·검색·기록과 잇기 + 메뉴 순서·탭별 ⓘ·반복 선택권 검증. 쓰기: node nb_link.js <스크린샷 폴더>
const { chromium, devices } = require('playwright'); const OUT = (process.argv[2] || '.') + '/'; const R = []; const ok = (n, c, info = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (info ? ' — ' + info : ''));
(async () => { const br = await chromium.launch(); const c = await br.newContext({ ...devices['Pixel 5'] }); await c.addInitScript(() => { try { localStorage.setItem('milal-tut-seen', '1'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); const W = ms => pg.waitForTimeout(ms);
  await pg.goto('http://localhost:8765/index.html'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 });
  await pg.evaluate(async () => { await loadBook(32); setRange({ b: 32, c1: 1, c2: 1 }); render(); });
  // 메뉴 순서
  await pg.click('#menuBtn'); await W(300); const mg = await pg.evaluate(() => [...document.querySelectorAll('.drawer .mgrp')].map(x => x.textContent));
  ok('메뉴: 번역본 · 히브리어 모음 · 밝기가 위, 계정(로그인)은 그 아래', mg[0] === '번역본' && mg[1] === '히브리어 모음' && mg[2] === '밝기' && (mg.length === 3 || mg[3] === '계정'), JSON.stringify(mg));
  await pg.click('#sheetX'); await W(300);
  // 탭별 ⓘ
  const info = async nav => { await pg.click(`.bnav [data-nav="${nav}"]`); await W(300); await pg.click('#sInfo'); await W(300); const t = await pg.evaluate(() => (document.querySelector('#sheetRoot h3') || {}).textContent); await pg.evaluate(() => { document.getElementById('sheetRoot').innerHTML = ''; }); return t; };
  const it = [await info('text'), await info('struct'), await info('research'), await info('notes')];
  ok('ⓘ는 지금 탭의 도움말: 본문·구조·연구·기록', it.join('|') === '본문 보는 법|장 구조 보는 법|연구 탭 쓰는 법|기록 탭 쓰는 법', it.join('|'));
  // 반복 선택권 (욥 1–2)
  const rp = await pg.evaluate(async () => { await loadBook(18); setRange({ b: 18, c1: 1, c2: 2 }); const S = view.st; S.mode = 'tool'; S.rmode = 'tool'; S.tool = '반복'; S.repMin = 3; S.repOrd = 'count'; S.repAll = false; render();
    const has = () => [...document.querySelectorAll('#sToolRes .slex')].some(x => /חִנָּם/.test(x.textContent)); const a = has(); S.repMin = 2; S.more = 10; render(); const b = has(); S.repOrd = 'text'; render(); const first = document.querySelector('#sToolRes .slex small').parentElement.parentElement.textContent; S.repAll = true; render(); const all = [...document.querySelectorAll('#sToolRes .slex .sl b')].map(x => x.textContent);
    S.repMin = 3; S.repOrd = 'count'; S.repAll = false; S.more = 1; return { a, b, opt: document.querySelectorAll('[data-repmin],[data-repord],#repAll').length, first: first.slice(0, 40), god: all.some(x => /하나님/.test(x)) }; });
  ok('반복: 3번 이상엔 없던 "까닭 없이(힌남, 욥 1:9·2:3)"가 2번 이상에서 보임, 차례대로 보기·흔한 낱말 넣기(하나님)', !rp.a && rp.b && rp.opt === 5 && rp.god, JSON.stringify(rp));
  // 연구 노트: 기록 탭 입구 → 새 연구
  await pg.evaluate(async () => { await loadBook(32); setRange({ b: 32, c1: 1, c2: 1 }); localStorage.removeItem('milal-studies'); localStorage.removeItem('milal-study-active'); }); await pg.click('.bnav [data-nav="notes"]'); await W(300);
  const nb0 = await pg.evaluate(() => ({ sec: !!document.querySelector('.nbrec'), btn: (document.querySelector('.nbrec [data-nbopen]') || {}).textContent }));
  ok('기록 탭 맨 위에 "본문 연구 노트 — 새 연구 시작"', nb0.sec && /새 연구 시작/.test(nb0.btn || ''), JSON.stringify(nb0));
  await pg.click('.nbrec [data-nbopen]'); await W(300); await pg.fill('#nbT', '요나의 도망'); await pg.fill('#nbQ', '요나는 왜, 어디로 내려가는가?'); await pg.click('#nbMake'); await W(400);
  const nb1 = await pg.evaluate(() => ({ mode: view.st.mode, chips: [...document.querySelectorAll('.nbguide .rtchip')].map(b => b.textContent), on: !!nbActive() }));
  ok('새 연구 → 노트 화면, "무엇을 관찰해 볼까요?"에 앱으로(반복·화자…)와 읽는 도구(장르 기준) 칩, 연구 켜짐', nb1.mode === 'study' && nb1.on && nb1.chips.some(x => /반복/.test(x)) && nb1.chips.some(x => /이야기를 읽는 도구/.test(x)) && nb1.chips.some(x => /말씀 공식/.test(x)), JSON.stringify(nb1));
  await pg.screenshot({ path: OUT + 'nb_page.png', fullPage: true });
  // 노트 → 읽는 도구(말씀 공식) → 앱으로 찾기 → 결과 '노트에 담기'(검색 조건 미리 채움) → 저장 → 노트에 모임
  await pg.click('[data-nbrt="talk:word"]'); await W(400); const t1 = await pg.evaluate(() => ({ mode: view.st.mode, open: [...document.querySelectorAll('.rtrow[open]')].map(d => d.dataset.rtk) }));
  ok('노트의 "말씀 공식" 칩 → 연구 탭 읽는 도구에서 그 도구가 펼쳐짐', t1.mode === 'start' && t1.open.join() === 'word', JSON.stringify(t1));
  await pg.evaluate(async () => { await loadBook(32); setRange({ b: 32, c1: 1, c2: 4 }); render(); }); await W(200);
  await pg.evaluate(() => rtRun('word lex=JHWH/\n', '시험')); await pg.waitForFunction(() => view.st.qres && !view.st.qres.loading, null, { timeout: 30000 }); await W(300);
  const lbl = await pg.evaluate(() => (document.querySelector('[data-qmemo]') || {}).textContent); await pg.click('[data-qmemo]'); await W(300);
  const ed = await pg.evaluate(() => ({ obs: document.querySelector('#anObs').value, tags: document.querySelector('#anTags').value }));
  ok('결과의 "노트에 담기" → 관찰 칸에 [검색으로 찾음] 조건·맞은 낱말·범위, 표시에 "검색 근거, 연구: 요나의 도망"', lbl === '노트에 담기' && /^\[검색으로 찾음 · 시험\]/.test(ed.obs) && /맞은 낱말: יְהוָה/.test(ed.obs) && /범위 /.test(ed.obs) && /검색 근거/.test(ed.tags) && /연구: 요나의 도망/.test(ed.tags), JSON.stringify(ed));
  await pg.fill('#anObs', ed.obs + '여호와의 말씀이 요나에게 임함'); await pg.click('#anSave'); await W(600);
  const n2 = await pg.evaluate(() => { const s = nbActive(); return { n: nbCount(s), it: nbItems(s).map(x => x.ref + ' ' + x.obs.slice(0, 20)) }; });
  ok('저장하면 연구 노트의 근거로 모임', n2.n >= 1 && /욘 1:1/.test(n2.it[0]), JSON.stringify(n2));
  // 틀 결과에도 메모
  const fr = await pg.evaluate(async () => { await loadBook(19); setRange({ b: 19, c1: 8, c2: 8 }); const S = view.st; S.mode = 'start'; S.rtab = 'flow'; S.rtSide = 'story'; S.rtOpen = 'frame'; S.rtFrame = true; render(); const b = document.querySelector('[data-rtfm]'); b.click(); await new Promise(r => setTimeout(r, 300)); return { lbl: b.textContent, obs: document.querySelector('#anObs').value }; });
  ok('[ ] 틀 결과의 낱말마다 "노트에 담기" — 관찰 칸에 처음 ⫽ 끝 절', fr.lbl === '노트에 담기' && /^\[ \] 틀 후보: '.+'\(.+\) — 처음 시 8:1 ⫽ 끝 시 8:9/.test(fr.obs), JSON.stringify(fr));
  await pg.evaluate(() => { document.getElementById('sheetRoot').innerHTML = ''; });
  ok('페이지 오류 없음', errs.length === 0, errs.join(' | '));
  console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length}/${R.length} PASS`); await br.close(); })();
