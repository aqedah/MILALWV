// 2026-12-22 GPT 코드 검토 반영: 연구 범위를 본문과 따로·39권 고르기·범위 바꾸기 하나로·아까 범위로·음역·한 성경 절 안에서·명령+키 예시·메모 자료 번호·겹친 뒤로·'맞은 자리' 뺌. 쓰기: node scope_1222.js
const { chromium, devices } = require('playwright'); const R = []; const ok = (n, c, info = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (info ? ' — ' + info : ''));
(async () => { const br = await chromium.launch(); const c = await br.newContext({ ...devices['iPhone 13'] }); await c.addInitScript(() => { try { localStorage.setItem('milal-tut-seen', '1'); } catch (e) {} });
  const pg = await c.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message)); const W = ms => pg.waitForTimeout(ms), E = f => pg.evaluate(f), T = s => E(`(document.querySelector(${JSON.stringify(s)})||{}).textContent||''`);
  const nav = async k => { await pg.click(`.bnav [data-nav="${k}"]`); await W(400); }; const pick = async t => { await pg.click(`#sheetRoot >> text=${t}`); await W(400); }; const items = () => E(() => [...document.querySelectorAll('#sheetRoot [data-rsc]')].map(b => b.textContent));
  const run = async () => { await pg.click('#qRun'); await pg.waitForFunction(() => view.st.qres && (view.st.qres.hits || (view.st.qres.err && !view.st.qres.loading)), null, { timeout: 60000 }); await W(500); };
  await pg.goto('http://localhost:8765/index.html'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 });
  await E(async () => { await loadBook(18); setRange({ b: 18, c1: 34, c2: 34 }); view.st.mode = 'verse'; render(); }); await W(300);
  // 0. 연구 탭은 본문 탭과 따로(2026-12-22 목사님)
  const view0 = () => E(() => ({ side: navOf(), R: view.st.R, vc: view.st.vc, sch: (document.querySelector('.sch') || {}).textContent, addr: document.querySelector('#sAddr').textContent, lead: (document.querySelector('.rlead') || {}).textContent || '' }));
  await E(async () => { await loadBook(1); setRange({ b: 1, c1: 3, c2: 3 }); render(); }); await nav('research'); const g0 = await E(() => ({ t: document.querySelector('.rgate h2').textContent, b: [...document.querySelectorAll('[data-rgate]')].map(x => x.textContent), addr: document.querySelector('#sAddr').textContent, tabs: document.querySelectorAll('[data-rtab]').length }));
  if (process.argv[2]) await pg.screenshot({ path: process.argv[2] + '/gate.png' });
  ok('창 3장을 읽다가 연구 탭 처음 → 창 3장을 따라가지 않고 "어디를 연구할까요?"', g0.t === '어디를 연구할까요?' && /39권/.test(g0.b[0]) && /본문에서 읽는 곳 — 창세기 3장/.test(g0.b[1]) && /연구 범위 정하기/.test(g0.addr) && g0.tabs === 0, JSON.stringify(g0));
  await pg.click('[data-rgate="pick"]'); await W(300); await pg.click('[data-pkb="18"]'); await W(300); await pg.click('[data-pkc="34"]'); await pg.click('[data-pkc="34"]'); await pg.click('#pkGo'); await W(600);
  const r1 = await view0(); await nav('text'); const t1 = await view0(); await pg.click('#sCNext'); await W(400); await nav('struct'); const t2 = await view0(); await nav('research'); const r2 = await view0(); await nav('text'); const t3 = await view0();
  ok('연구 범위 욥 34장으로 정함 → 본문은 창 3장 그대로 → 창 4장으로 넘겨도 연구는 욥 34장, 본문·구조는 창 4장', /욥기 34장/.test(r1.lead) && t1.R.b === 1 && t1.vc === 3 && t2.R.b === 1 && t2.vc === 4 && /욥기 34장/.test(r2.lead) && t3.R.b === 1 && t3.vc === 4, JSON.stringify([r1.lead, t1.addr, t2.addr, r2.lead, t3.addr]));
  await nav('research'); await E(() => { const S = view.st; S.rtSide = 'talk'; S.rtOpen = 'rq'; render(); }); await W(200); await pg.click('[data-rtapp="rq:0"]'); await pg.waitForFunction(() => view.st.qres && view.st.qres.hits, null, { timeout: 60000 }); await W(300); await pg.click('.shit'); await W(500); const o1 = await view0();
  await nav('research'); const o2 = await E(() => stRangeLabel()); await nav('text'); const o3 = await view0();
  ok('연구 결과의 절(욥 34장)을 열어 본 뒤에도 연구 범위는 욥 34장, 본문 탭은 읽던 창 4장', o1.R.b === 18 && /욥기 34장/.test(o2) && o3.R.b === 1 && o3.vc === 4, JSON.stringify([o1.addr, o2, o3.addr]));
  await E(() => scrollTo(0, 700)); await W(200); const y0 = await E(() => scrollY); await nav('research'); await nav('text'); const y1 = await E(() => scrollY); ok('본문 탭에 돌아오면 읽던 자리(스크롤)도 그대로', y0 > 300 && Math.abs(y0 - y1) < 5, y0 + '→' + y1);
  await pg.reload(); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L && document.querySelector('#sAddr'), null, { timeout: 60000 }); await W(500); const u1 = await view0(); await nav('research'); await W(500); const u2 = await view0();
  ok('다시 열어도 본문은 창 4장, 연구는 욥 34장', u1.R.b === 1 && u1.R.c1 === 4 && /욥기 34장/.test(u2.lead), JSON.stringify([u1.addr, u2.lead]));
  // 1. 읽는 도구 칸의 '범위 바꾸기' → 시트
  await pg.click('#rPickScope'); await W(300); const i1 = await items();
  ok('읽는 도구 [범위 바꾸기] → 범위 시트(구약 전체는 없음 — 여기서는 쓰지 않으므로)', i1.some(t => /본문에서 읽는 곳 — 창세기 4장/.test(t)) && !i1.some(t => /구약 전체/.test(t)), JSON.stringify(i1));
  await pg.click('#sheetRoot [data-rsc="chap"]'); await W(400); await pg.click('button:text-is("32")'); await pg.click('button:text-is("37")'); await pg.click('#pkGo'); await W(400);
  ok('32–37장으로 바뀜', /욥기 32–37장/.test(await T('.rlead')), await T('.rlead'));
  // 2. 찾기 칸도 같은 시트 + 아까 범위로
  await pg.click('[data-rtab="find"]'); await W(300); await pg.click('#rPickScope'); await W(300); const i2 = await items();
  ok('찾기 칸도 같은 시트: 아까 범위로(욥 34장)·구약 전체 있음', /아까 범위로 — 욥기 34장/.test(i2[0]) && i2.some(t => /구약 전체/.test(t)), JSON.stringify(i2));
  await pick('본문에서 읽는 곳 — 창세기 4장'); const l2 = await T('.rlead'); await pg.click('#rPickScope'); await W(300); const i3 = await items(); await pick('아까 범위로 — 욥기 32–37장'); await W(400);
  ok('본문에서 읽는 곳(창 4장)으로 바꾼 뒤 "아까 범위로" → 욥기 32–37장', /창세기 4장/.test(l2) && /아까 범위로 — 욥기 32–37장/.test(i3[0]) && /욥기 32–37장/.test(await T('.rlead')), l2 + ' → ' + await T('.rlead'));
  // 3. 카드 화면 [바꾸기] — 조건 유지, 구약 전체에서 아까 범위로
  await pg.click('[data-rstart="query"]'); await W(400);
  await pg.fill('[data-qclexq="0"]', '하나님'); await W(300); const sug = await E(() => [...document.querySelectorAll('[data-qcpick]')].map(b => b.textContent.trim()));
  ok("'하나님' 후보에 음역: 엘로힘·엘·엘라·엘로아", ['엘로힘', '엘 ', '엘라 ', '엘로아'].every(x => sug.some(t => t.includes(' ' + x))), JSON.stringify(sug));
  await E(() => [...document.querySelectorAll('[data-qcpick]')].find(b => / 엘로힘 /.test(b.textContent)).click()); await W(300);
  ok('고른 낱말·읽어 보면에도 음역', /엘로힘/.test(await T('.qlexv')) && /사전형 엘로힘 '하나님, 신'/.test(await T('.qsay')), await T('.qsay'));
  await pg.click('#qcAdd'); await W(300); await pg.fill('[data-qclexq="1"]', '말하다'); await W(300); await E(() => [...document.querySelectorAll('[data-qcpick]')].find(b => / 아마르 /.test(b.textContent)).click()); await W(300);
  const q0 = await E(() => JSON.stringify(view.st.qc)); await pg.click('#qScopeChange'); await W(300); await pick('구약 전체 — 39권'); const s1 = await T('.qscope');
  await pg.click('#qScopeChange'); await W(300); const i4 = await items(); await pick('아까 범위로 — 욥기 32–37장'); const s2 = await T('.qscope');
  ok('카드 화면 [바꾸기]: 구약 전체 → "아까 범위로" → 32–37장, 만든 카드 그대로', /구약 전체/.test(s1) && /욥기 32–37장/.test(s2) && q0 === await E(() => JSON.stringify(view.st.qc)), s1 + ' → ' + s2);
  await pg.click('#qScopeChange'); await W(300); await pick('이 책 전체 — 욥기');
  // 4. 한 문장 0건 → 한 성경 절 안에서
  await run(); const z = await E(() => ({ n: view.st.qres.n, b: !!document.querySelector('[data-qverse]') })); await pg.click('[data-qverse]'); await pg.waitForFunction(() => view.st.qres && view.st.qres.hits && view.st.qres.n > 0, null, { timeout: 60000 }); await W(300);
  const v = await E(() => ({ n: view.st.qres.n, t: view.st.qres.text, bad: [...view.st.qres.hits.keys()].filter(vi => { const [, , , , , s, n] = SD.V[vi], L = Array.from({ length: n }, (_, k) => SD.L[SD.wl[s + k]][1]); return !(L.includes('>LHJM/') && L.includes('>MR[')); }).length, real: (() => { let k = 0; SD.V.forEach(x => { if (x[0] !== 18) return; const L = Array.from({ length: x[6] }, (_, i) => SD.L[SD.wl[x[5] + i]][1]); if (L.includes('>LHJM/') && L.includes('>MR[')) k++; }); return k; })(), hits: view.st.qres.hits.size }));
  ok("욥기 '하나님'+'말하다': 한 문장 0건 → [한 성경 절 안에서 찾아보기] → 본문을 직접 센 절 수와 같음", z.n === 0 && z.b && /^verse\n/.test(v.t) && v.bad === 0 && v.hits === v.real && v.hits > 0, JSON.stringify({ z, v }));
  await E(() => { const S = view.st; S.qui = 'card'; S.qc = qcNew('clause'); S.qc.cl = { domain: 'N' }; S.qc.ws = [{ c: { lex: '>LHJM/' }, fn: '', op: '' }, { c: { lex: '>MR[' }, fn: '', op: '' }]; qcSync(); S.qres = null; render(); }); await run();
  ok("절에 건 조건(서술)이 있으면 권하지 않음(뜻이 바뀌므로)", await E(() => view.st.qres.n === 0 && !document.querySelector('[data-qverse]')));
  // 5. 명령 + 키 예시(구약 전체)
  await E(async () => { await ensureAll(); view.st.wide = true; view.st.qres = null; view.st.qOpenQs = true; render(); }); await W(300); await pg.click('[data-qcq="impvki"]'); await pg.waitForFunction(() => view.st.qres && view.st.qres.hits, null, { timeout: 60000 });
  const ki = await E(() => ({ h: view.st.qres.hits.size, ref: [...view.st.qres.hits.keys()].slice(0, 3).map(x => sRef(x)) })); ok("예시 '명령 다음에 까닭(키)' → 구약 전체 결과가 0이 아님", ki.h > 200, JSON.stringify(ki));
  // 6. '맞은 자리' 없음, 메모 번호는 접힘
  ok("결과에 '맞은 자리/왜 찾혔나' 단추 없음", await E(() => !document.querySelector('[data-qwhy],.qwhy') && !/왜 찾혔나|맞은 자리/.test(document.body.innerText)));
  await pg.click('[data-qmemo]'); await W(400); const m1 = await E(() => document.getElementById('sheetRoot').innerText); await pg.click('.anids summary'); await W(200); const m2 = await E(() => document.getElementById('sheetRoot').innerText);
  ok("메모 창: 번호는 '자료 번호'를 펼쳐야 보임", !/clause_atom/.test(m1) && /clause_atom \d+/.test(m2), m1.slice(0, 60)); await E(() => { document.getElementById('sheetRoot').innerHTML = ''; });
  // 7. 겹친 뒤로: 욥 34:5 → 용례 → 창 38:26 → 그 절의 낱말 용례 → 뒤로 ×3
  await E(() => { const S = view.st; S.wide = false; S.back = null; S.fromText = null; setRange({ b: 18, c1: 34, c2: 34 }); S.mode = 'verse'; render(); });
  const st = () => E(() => ({ m: view.st.mode, at: view.st.mode === 'word' ? SD.L[view.st.lex][1] : view.st.R.b + ':' + view.st.vc }));
  await pg.click('[data-vinfo="13691"]'); await W(400); await pg.click('text=차다크티'); await W(300); const bt = await E(() => [...document.querySelectorAll('.rbtns button')].map(b => b.textContent.trim()));
  ok('낱말 칸 단추 이름: 다른 용례 보기 (구약 전체) / 이 꼴로 찾기 (줄기·형태)', bt[0] === '다른 용례 보기 (구약 전체)' && bt[1] === '이 꼴로 찾기 (줄기·형태)', JSON.stringify(bt));
  await pg.click('[data-sfindw]'); await W(500); const a1 = await st(); await E(() => gotoVerse(SD.V.findIndex(x => x[0] === 1 && x[1] === 38 && x[2] === 26))); await W(500); const a2 = await st();
  await E(() => wordFromText(SD.L.findIndex(x => x[1] === 'JHWDH/'))); await W(500); const a3 = await st(); const bk = []; for (let i = 0; i < 3; i++) { await pg.goBack(); await W(600); bk.push(await st()); }
  ok('네 번 옮겨 간 뒤 휴대전화 뒤로 세 번 → 창 38장 → 차다크 용례 → 욥 34장 차례로', a1.m === 'word' && a2.at === '1:38' && a3.at === 'JHWDH/' && bk[0].at === '1:38' && bk[1].at === 'YDQ[' && bk[2].m === 'verse' && bk[2].at === '18:34', JSON.stringify([a1, a2, a3, bk]));
  // 8. 검색 결과 → 절 → 용례 → 뒤로 → 절 → 뒤로 → 결과
  await E(() => { const S = view.st; S.back = null; S.fromText = null; S.mode = 'query'; S.rmode = 'query'; S.qui = 'card'; S.qc = qcNew('word'); S.qc.ws[0].c = { lex: '>L/' }; qcSync(); S.qres = null; render(); }); await nav('research'); await run(); await pg.click('.shit'); await W(500); const d1 = await st(); await E(() => wordFromText(SD.L.findIndex(x => x[1] === '>L/'))); await W(400);
  await pg.goBack(); await W(500); const d2 = await st(); const hb = await T('#sBack'); await pg.goBack(); await W(500); const d3 = await E(() => ({ m: view.st.mode, n: view.st.qres && view.st.qres.n }));
  ok('검색 결과 → 절 → 용례 → 뒤로는 그 절, 한 번 더는 검색 결과', d2.m === 'verse' && d2.at === d1.at && /검색 결과/.test(hb) && d3.m === 'query' && d3.n > 0, JSON.stringify([d1, d2, hb, d3]));
  const wd = await E(() => document.documentElement.scrollWidth - innerWidth); ok('가로로 넘치지 않음', wd <= 1, String(wd));
  // 8-1. 다른 책·장 고르기 → 39권 → 받지 않은 책의 장 → 그 범위로
  await E(() => { const S = view.st; S.mode = 'start'; S.rmode = 'start'; S.rtab = 'flow'; render(); }); await pg.click('#rPickScope'); await W(300); await pg.click('#sheetRoot [data-rsc="pick"]'); await W(300);
  const bk39 = await E(() => ({ n: document.querySelectorAll('[data-pkb]').length, on: [...document.querySelectorAll('[data-pkb].on')].map(b => b.textContent), ch: document.querySelectorAll('[data-pkc]').length })); if (process.argv[2]) await pg.screenshot({ path: process.argv[2] + '/pick39.png', fullPage: true });
  ok('다른 책·장 고르기 → 구약 39권 목록, 지금 책(욥기) 표시', bk39.n === 39 && bk39.on.join() === '욥기' && bk39.ch === 0, JSON.stringify(bk39));
  await pg.click('[data-pkb="8"]'); await W(300); await pg.click('[data-pkc="1"]'); await pg.click('[data-pkc="2"]'); await W(200); const vv = await E(() => document.querySelectorAll('#pkV2 option').length); await pg.click('#pkGo'); await W(1500);
  const ru = await T('.rlead'); const cnt = await E(() => [...document.querySelectorAll('[data-rtcnt]')].map(e => e.textContent)); await pg.click('#rPickScope'); await W(300); const i5 = await items(); await E(() => { document.getElementById('sheetRoot').innerHTML = ''; });
  ok('룻기 1–2장 고르기 → 읽는 도구가 룻기로, 아까 범위로에 욥기', /룻기 1–2장/.test(ru) && vv === 23 && cnt.length > 0 && cnt.every(t => !/…/.test(t)) && i5.some(t => /아까 범위로 — /.test(t)), JSON.stringify([ru, vv, cnt.slice(0, 3), i5[0]]));
  // 9. 옛 화면(?ux=0)
  await pg.goto('http://localhost:8765/index.html?ux=0'); await pg.waitForFunction(() => typeof SD !== 'undefined' && SD && SD.L, null, { timeout: 60000 }); await E(() => { const S = view.st; S.mode = 'query'; S.qkey = '예시1'; S.qt = Q_RECIPES['예시1']; qOpen('예시1'); }); await W(1500);
  ok('옛 화면(?ux=0)에서도 검색 결과가 나옴', await E(() => !ux2() && !!(view.st.qres && view.st.qres.hits)));
  ok('페이지 오류 없음', errs.length === 0, errs.join(' | '));
  console.log(R.join('\n')); console.log(`\n${R.filter(x => x.startsWith('PASS')).length}/${R.length} PASS`); await br.close(); })();
