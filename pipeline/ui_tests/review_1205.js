// 2026-12-05 GPT 사용자 경험 평가 반영: 관련 낱말 표시·욥기 단추·전환 단추 이름·확인됨 구별·신약 보기·백업 알림. 쓰기: node review_1205.js
const { chromium, devices } = require('playwright'); const R = []; const ok = (n, c, info = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (info ? ' — ' + info : ''));
(async () => { const br = await chromium.launch(); const c = await br.newContext({ ...devices['Pixel 5'] }); await c.addInitScript(() => { try { localStorage.setItem('milal-tut-seen', '1'); localStorage.removeItem('milal-last-backup'); localStorage.removeItem('milal-bk-snooze'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); const W = ms => pg.waitForTimeout(ms);
  await pg.goto('http://localhost:8765/index.html'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 });
  await pg.click('.bnav [data-nav="research"]'); await pg.evaluate(() => { const g = document.querySelector('[data-rgate="ch"]'); g && g.click(); });
  const at = async (b, ch, side) => { await pg.evaluate(async ([b, ch, side]) => { await loadBook(b); setRange({ b, c1: ch, c2: ch }); const S = view.st; S.mode = 'start'; S.rtab = 'flow'; S.rtSide = side; S.rtOpen = null; render(); }, [b, ch, side]); await W(300); };
  // 1. 관련 낱말 0곳 — '없다'가 아니라는 풀이
  await at(32, 1, 'story'); await pg.waitForFunction(() => [...document.querySelectorAll('[data-rtcnt]')].every(e => !/…/.test(e.textContent)), null, { timeout: 20000 });
  const z = await pg.evaluate(() => { const e = [...document.querySelectorAll('[data-rtcnt].zero')][0]; return e && { t: e.textContent, tip: e.title }; });
  ok('0일 때 "관련 낱말 0곳" + "쓰이지 않았다는 뜻은 아님" 풀이', z && /관련 낱말 0곳/.test(z.t) && /쓰이지 않았다는 뜻은 아닙니다/.test(z.tip), JSON.stringify(z));
  // 3. 전환 단추 이름·덧말
  await pg.click('.rtrow[data-rtk="turn"] summary'); await W(100);
  const tr = await pg.evaluate(() => document.querySelector('.rtrow[data-rtk="turn"] .rtbody').textContent);
  ok('▲ 전환: 단추 "문장 꼴이 바뀌는 곳 (전환의 단서)" + 극적인 돌아섬은 본문에서 판단', /문장 꼴이 바뀌는 곳 \(전환의 단서\)/.test(tr) && /극적으로 돌아서는 곳인지는 본문/.test(tr), tr.slice(0, 120));
  const mini = await pg.evaluate(() => [...document.querySelectorAll('.rmini .rtile')].map(t => t.textContent).join('|'));
  ok('앱이 찾아 주는 것: 전환 칸 풀이 "문장 꼴의 변화"', /문장 꼴의 변화/.test(mini) && !/서술 흐름/.test(mini), mini);
  // 5. 신약 보기 표시
  await at(32, 1, 'talk'); await pg.click('.rtrow[data-rtk="rq"] summary'); await W(100);
  const nt = await pg.evaluate(() => ({ rq: document.querySelector('.rtrow[data-rtk="rq"] .rtnt') ? 1 : 0, f: [rtNT('롬 8:31 "누가"'), rtNT('욥 38:4'), rtNT('사 1:20 · 레 19:3'), rtNT('계 1:20'), rtNT('요 19:36'), rtNT('시 23:1')].join('') }));
  ok('신약 보기(롬 8:31) 옆에 "열 수 없습니다" 표시, 구약 보기는 표시 없음', nt.rq === 1 && nt.f === 'truefalsefalsetruetruefalse', JSON.stringify(nt));
  // 2. 욥기 단추: 요나에서는 없음
  await pg.evaluate(() => { const S = view.st; S.mode = 'query'; S.rmode = 'query'; S.qui = 'card'; S.qc = qcNew('word'); qcSync(); S.qres = null; render(); }); await W(300);
  ok('요나서 검색 카드에는 욥기 말하는 이별 단추가 없음', await pg.evaluate(() => !document.querySelector('[data-rjob]')));
  // 4. 화자: 앱 판정과 확인됨 구별
  await pg.evaluate(async () => { const S = view.st; S.mode = 'tool'; S.tool = '화자'; S.rmode = 'tool'; render(); }); await pg.waitForFunction(() => document.querySelector('.spkwho i'), null, { timeout: 30000 });
  const sp = await pg.evaluate(() => ({ labs: [...new Set([...document.querySelectorAll('.spkwho i')].map(i => i.textContent))], tip: document.querySelector('.spkwho i').title, rule: document.querySelector('.spkturns').previousElementSibling.previousElementSibling ? document.body.textContent.includes('사람(목사님)이 원문을 보고 확인한') : false }));
  ok('화자: 앱이 정한 것은 "앱 · 확실/추정", 풀이에 "사람이 확인한 공용 자료"', sp.labs.every(l => /^앱 · |^✓ 확인됨|^✎ /.test(l)) && sp.labs.some(l => /^앱 · /.test(l)) && /앱이 정함/.test(sp.tip) && sp.rule, JSON.stringify(sp));
  // 6. 백업 알림
  await pg.evaluate(() => { const L = []; for (let i = 0; i < 6; i++) L.push({ t: Date.now() - i, b: 32, c: 1, v: 1, heb: 'א', lex: 'X', han: 'x', gl: 'x', st: 0, m: '시험' + i }); saveStudyNotes(L); }); await pg.click('.bnav [data-nav="notes"]'); await W(400);
  const bk = await pg.evaluate(() => (document.querySelector('.bknag') || {}).textContent || '');
  ok('기록 5건 넘고 백업한 적 없으면 기록 탭 맨 위에 알림', /이 기기에만 있습니다/.test(bk) && /아직 백업한 적이 없습니다/.test(bk), bk.slice(0, 80));
  await pg.click('[data-bknag="later"]'); await W(200); await pg.evaluate(() => render()); await W(200);
  ok('"나중에" → 숨기고 다시 그려도 안 보임(7일)', await pg.evaluate(() => !document.querySelector('.bknag') && +localStorage.getItem('milal-bk-snooze') > Date.now() + 6 * 864e5));
  await pg.evaluate(() => { localStorage.removeItem('milal-bk-snooze'); render(); }); await W(200);
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-bknag="now"]')]); await W(300);
  const bd = await pg.evaluate(() => ({ box: !!document.querySelector('.bknag'), last: +localStorage.getItem('milal-last-backup') }));
  ok('"백업 내려받기" → 파일을 받고 알림이 사라지며 마지막 백업 시각을 적어 둠', !!dl && !bd.box && bd.last > Date.now() - 60000, dl.suggestedFilename() + ' ' + JSON.stringify(bd));
  await pg.evaluate(() => render()); await W(200); ok('백업한 뒤에는 알림 없음', await pg.evaluate(() => !document.querySelector('.bknag')));
  ok('페이지 오류 없음', errs.length === 0, errs.join(' | '));
  console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length}/${R.length} PASS`); await br.close(); })();
