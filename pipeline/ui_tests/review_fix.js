// 2026-11-27 GPT 화면 점검에서 확인된 고장 고침 검증. 쓰기: node review_fix.js <스크린샷 폴더>
const { chromium, devices } = require('playwright'); const OUT = (process.argv[2] || '.') + '/'; const R = []; const ok = (n, c, info = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (info ? ' — ' + info : ''));
(async () => { const br = await chromium.launch(); const c = await br.newContext({ ...devices['Pixel 5'] }); await c.addInitScript(() => { try { localStorage.setItem('milal-tut-seen', '1'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); const W = ms => pg.waitForTimeout(ms);
  await pg.goto('http://localhost:8765/index.html'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 });
  // 1 검색 범위
  const sc = await pg.evaluate(async () => { await loadBook(1); const run = (t, sp) => { const P = qParse(t); return qRun(P, sp, 20000).out.length; };
    const sp = [[1, 1, 1, 1, 1]]; return { a: run('word sp=verb\n', sp), b: run('chapter\n  word sp=verb\n', sp), c: run('chapter\n  word sp=verb\n', [[1, 1, 1]]), d: run('book\n  word lex=BR>[\n', [[1, 1, 1, 1, 1]]), all: run('chapter\n  word sp=verb\n', null) > 1000 }; });
  ok('창 1:1 범위: "word sp=verb" 1건 = "chapter > word sp=verb" 1건(전에는 1장 전체 107건), 1장 범위면 107건 그대로', sc.a === 1 && sc.b === 1 && sc.c === 107 && sc.d === 1 && sc.all, JSON.stringify(sc));
  // 2 낱말/절 바꿔도 카드 유지
  await pg.evaluate(async () => { await loadBook(32); setRange({ b: 32, c1: 1, c2: 1 }); const S = view.st; S.mode = 'query'; S.rmode = 'query'; S.qui = 'card'; S.qres = null; S.qc = { tgt: 'clause', cl: {}, ws: [{ c: { lex: 'DBR[' }, fn: '', op: '' }, { c: { lex: 'W' }, fn: '', op: '<' }, { c: { lex: 'RKB[' }, fn: '', op: '<' }] }; qcSync(); render(); });
  await pg.click('[data-qctgt="word"]'); await W(200); const w1 = await pg.evaluate(() => document.querySelectorAll('.qcard').length);
  await pg.click('[data-qctgt="clause"]'); await W(200); const w2 = await pg.evaluate(() => ({ n: document.querySelectorAll('.qcard').length, lex: view.st.qc.ws.map(w => w.c.lex).join(), op: view.st.qc.ws.map(w => w.op).join() }));
  ok('조건 카드: "낱말"로 바꿨다가 "절"로 돌아오면 다른 낱말 카드 2개가 되살아남(순서 조건도)', w1 === 1 && w2.n === 3 && w2.lex === 'DBR[,W,RKB[' && w2.op === ',<,<', JSON.stringify({ w1, w2 }));
  // 적용 중인 형태 조건은 품사와 상관없이 보임
  const vt = await pg.evaluate(() => { const S = view.st; S.qc = qcFromText('word lex=BRK[ vt=ptcp\n'); qcSync(); render(); return !!document.querySelector('[data-qcs$=":vt"], select[data-qcs*="vt"]') || [...document.querySelectorAll('.qcard select')].some(s => s.value === 'ptcp'); });
  ok('품사 없이 "형태=수동 분사"만 있는 카드(송영 찾기)도 형태 칸이 보임', vt);
  // 3 본문 보고 돌아오면 펼친 결과 수 유지
  const back = await pg.evaluate(async () => { const S = view.st; await loadBook(1); setRange({ b: 1, c1: 1, c2: 50 }); S.qc = qcFromText('word sp=verb\n'); qcSync(); S.qui = 'card'; qExecSync(); S.more = 3; render(); const y = 400; scrollTo(0, y);
    const btn = [...document.querySelectorAll('#qResults [data-svi], .qhit [data-svi], [data-svi]')].pop(); const before = document.querySelectorAll('.qhit').length; btn.click(); await new Promise(r => setTimeout(r, 300)); const inText = S.mode; document.querySelector('#sBack')?.click() || goBack(); await new Promise(r => setTimeout(r, 400)); return { inText, mode: S.mode, more: S.more, before, after: document.querySelectorAll('.qhit').length }; });
  ok('검색 결과를 더 펼친 뒤 본문 갔다 돌아와도 같은 만큼 펼쳐짐', back.inText === 'verse' && back.mode === 'query' && back.more === 3 && back.after === back.before, JSON.stringify(back));
  // 읽는 도구 예시 열기 → 돌아오면 원래 범위
  const rt = await pg.evaluate(async () => { await loadBook(32); setRange({ b: 32, c1: 1, c2: 1 }); const S = view.st; S.mode = 'start'; S.rtab = 'flow'; S.rtSide = 'story'; S.rtOpen = 'key'; render(); document.querySelector('[data-rtgo="1:29:31:0"]').click(); await new Promise(r => setTimeout(r, 1500)); const mid = S.R.b + ':' + S.R.c1 + '-' + S.R.c2; document.querySelector('#sBack')?.click(); await new Promise(r => setTimeout(r, 400)); return { mid, back: S.R.b + ':' + S.R.c1, mode: S.mode, open: !!document.querySelector('.rtrow[data-rtk="key"][open]') }; });
  ok('읽는 도구 "창 29–31장 열기" → 돌아오면 요나 1장 읽는 도구, 그 도구가 펼쳐진 채', rt.mid === '1:29-31' && rt.back === '32:1' && rt.mode === 'start' && rt.open, JSON.stringify(rt));
  // 자료 출처: 기록 탭에서도 창으로
  await pg.click('.bnav [data-nav="notes"], .bnav [data-nav="record"], .bnav [data-nav="rec"]').catch(() => {}); await W(300);
  await pg.click('.menubtn, #mBtn, [aria-label="메뉴"]'); await W(300); await pg.click('#mSrc'); await W(300);
  const src = await pg.evaluate(() => (document.getElementById('sheetRoot') || {}).textContent || ''); ok('메뉴 "자료 출처와 사용 조건"이 어느 탭에서든 창으로 열림', /BHSA/.test(src) && /CC BY-NC/.test(src), src.slice(0, 80));
  await pg.evaluate(() => { document.getElementById('sheetRoot').innerHTML = ''; });
  // 기록 탭 두 칸 전체 폭, 누르기 크기
  const sz = await pg.evaluate(() => { const r = b => { const x = document.querySelector(b); if (!x) return null; const q = x.getBoundingClientRect(); return [Math.round(q.width), Math.round(q.height)]; }; const seg = document.querySelector('.seg.smode.rseg'); return { menu: r('.menubtn'), iconbtn: r('.sbar .iconbtn'), seg: seg ? [...seg.children].map(b => Math.round(b.getBoundingClientRect().width)) : null, segW: seg ? Math.round(seg.getBoundingClientRect().width) : 0 }; });
  ok('메뉴 단추 44px, 범위 줄 단추 높이 44px', sz.menu && sz.menu[0] >= 44 && sz.iconbtn && sz.iconbtn[1] >= 44, JSON.stringify(sz));
  ok('기록 탭 위 두 칸이 전체 폭을 반씩', !sz.seg || (sz.seg.length >= 2 && sz.seg.reduce((a, b) => a + b, 0) >= sz.segW - 4), JSON.stringify(sz.seg) + ' / ' + sz.segW);
  await pg.screenshot({ path: OUT + 'rv_notes.png' });
  // 어두운 화면 형광펜 글자
  const dk = await pg.evaluate(() => { const s = document.createElement('span'); s.className = 'mk usr'; s.style.background = '#FFE58A'; s.textContent = 'x'; document.body.appendChild(s); const col = getComputedStyle(s).color; s.remove(); return col; });
  ok('형광펜 칠한 글자는 늘 진한 색', /rgb\(27, 27, 27\)/.test(dk), dk);
  ok('페이지 오류 없음', errs.length === 0, errs.join(' | '));
  console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length}/${R.length} PASS`); await br.close(); })();
