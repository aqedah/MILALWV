/* ===== 읽는 도구 (2026-11-26 목사님) — CBSR 가이드북 책머리를 연구 탭으로
   · 이야기를 읽는 도구 / 대화를 읽는 도구 / 성경의 장르 / '성경 전체로'의 다섯 갈래
   · 글(설명·표시·보기)은 책 그대로 옮긴다. 앱이 원문 자료로 도울 수 있는 도구에만 '앱으로 찾기'를 단다.
     앱은 낱말 모양만 찾으므로(후보), 그것이 그 도구에 해당하는지는 언제나 본문에서 판단한다.
   · 앞서 있던 흐름 도구(반복·화자·장면·전환·인물)는 '앱이 찾아 주는 것'으로 그대로 두고, 해당하는 읽는 도구에서도 이어 준다. ===== */
/* 2026-11-29: 도구 한 벌은 CBSR 책머리 23가지(이야기 13 · 대화 10)를 따른다.
   · 이름·기호·설명·보기·장르·아이러니·'한 본문에 여러 도구'는 RT_BOOK(app/rt_book.js, CBSR tools.json을 굳힌 것)에서 읽고,
     열 때 CBSR의 tools.json이 더 새것이면 그것으로 바꾼다(rtFetchBook). 목사님이 책머리를 고치면 따로 고치지 않아도 된다.
   · MILAL에만 있는 것(k·그림말 pic·표시 mk·보기 절 열기 go·앱으로 찾기 app·덧말 hint)은 도구 이름으로 묶어 여기 둔다. */
const RT_EXTRA={
 "열쇠말":{k:"key",pic:"한 낱말이 끝까지",mk:"동그라미를 치고, 〈 〉의 낱말은 그 옆에 작게 적습니다.",go:[["창 29–31장",1,29,31]],app:[{t:"이 본문에서 되풀이되는 낱말 보기",tool:"반복"}],hint:"원문에서 같은 낱말이면 번역이 달라도 한 줄에 모입니다."},
 "반복":{k:"rep",pic:"무엇이 달라지나 (A′ A″ A‴)",mk:"동그라미, 긴 말은 물결 밑줄을 긋고 ¹²³을 붙입니다.",go:[["창 5장",1,5,5]],app:[{t:"이 본문에서 되풀이되는 말 보기",tool:"반복"}]},
 "점층":{k:"climax",pic:"갈수록 무겁게",mk:"절 앞에 1 2 3을 적습니다.",go:[["창 22:2",1,22,22,2]]},
 "대조":{k:"contrast",pic:"나란히 놓고 비교 (A⇔B)",mk:"짝을 이루는 절 앞에 A A를 적습니다.",go:[["출 1:12",2,1,1,12]]},
 "틀":{k:"frame",pic:"한 단락으로 묶음 (처음, 끝)",mk:"처음과 끝에 [ ]를 칩니다.",go:[["시 8:1",19,8,8,1],["시 8:9",19,8,8,9]],app:[{t:"이 본문의 처음과 끝 맞대 보기",frame:1}]},
 "서술 공식":{k:"narr",pic:"이야기를 열고 닫는 말 (¶)",mk:"네모를 칩니다.",go:[["창 6:9",1,6,6,9],["왕상 22:42",11,22,22,42]],app:[{t:"'…의 족보(톨레도트)' 찾기",q:"word lex=TWLDWT/\n"},{t:"왕의 즉위 공식(나이·해·왕이 될 때) 찾기",q:"verse\n  w1:word lex=BN/\n  w2:word lex=CNH/\n  w3:word lex=MLK[ vt=infc\nw1 # w2\nw2 # w3\nw1 # w3\n"},{t:"누가 말하나 (말머리·화자)",tool:"화자"}],hint:"'그 후에', '그때에'처럼 단락을 여는 말은 너무 흔해서 넣지 않았습니다. 새 단락이 시작되는지는 본문에서 보세요."},
 "전형장면":{k:"type",pic:"같은 틀, 다른 장면",mk:"같은 틀의 장면 앞에 A A′를 적습니다.",go:[["창 24장",1,24,24],["창 29장",1,29,29],["출 2장",2,2,2]],app:[{t:"두 본문 나란히 비교하기",cmp:1}]},
 "전환":{k:"turn",pic:"흐름이 돌아섬",mk:"여백에 ▲를 적고, 장면이 바뀌는 곳에는 ┄ 점선을 긋습니다.",go:[["창 8:1",1,8,8,1]],app:[{t:"문장 꼴이 바뀌는 곳 (전환의 단서)",tool:"전환"},{t:"때·곳이 바뀌는 곳 (장면의 단서)",tool:"장면"}],hint:"앱은 문장 꼴(동사 없는 문장, 완료형 문장 등)이나 때·곳을 알리는 말이 바뀌는 곳을 찾습니다. 창 8:1처럼 이야기가 극적으로 돌아서는 곳인지는 본문을 읽고 판단하세요."},
 "해설":{k:"aside",pic:"서술자가 독자에게 (ⓘ)",mk:"여백에 ⓘ를 적습니다.",go:[["삼상 9:9",9,9,9,9],["왕상 16:34",11,16,16,34]],app:[{t:"'오늘까지' 찾기",q:"phrase\n  w1:word lex=<D\n  w2:word lex=JWM/\n  w3:word lex=ZH\nw1 # w2\nw2 # w3\nw1 # w3\n"},{t:"'여호와의 말씀과 같이' 찾기",q:"phrase\n  w1:word lex=K\n  w2:word lex=DBR/\n  w3:word lex=JHWH/\nw1 # w2\nw2 # w3\nw1 # w3\n"}],hint:"해설은 낱말 모양보다 판단이 앞섭니다. 찾은 곳이 서술자의 해설인지 꼭 본문에서 보세요. 삼상 9:9처럼 옛말을 풀어 주는 해설은 앱이 찾지 못합니다."},
 "속마음":{k:"inner",pic:"겉말과 속마음",mk:"빗금 형광펜을 칠합니다.",go:[["삼상 18:11",9,18,18,11]],app:[{t:"'마음에(속으로) 말하다' 찾기",q:"clause\n  w1:word lex=>MR[\n  w2:word lex=LB/|LBB/\nw1 # w2\n"}]},
 "침묵":{k:"silence",pic:"대답이 없음",mk:"여백에 ◎를 적습니다.",go:[["레 10:3",3,10,10,3]],app:[{t:"'잠잠하다' 낱말 찾기",q:"word lex=DMM[|XRC[|XCH[\n"}],hint:"'잠잠하다'라는 말이 없는 침묵(대답할 자리에 대답이 없음)은 앱이 찾지 못합니다. 본문을 읽으며 보세요."},
 "생략":{k:"ellipsis",pic:"빠진 말 (∧)",mk:"빠진 자리에 ∧, 더해진 말에 +를 적습니다.",app:[{t:"준비한 말과 실제 한 말 비교하기",cmp:1}]},
 "아이러니":{k:"irony",pic:"어긋남 (겉, 속)",mk:"여백에 ?!를 적습니다.",go:[["삿 6:12",7,6,6,12]]},
 "말씀 공식":{k:"word",pic:"누가 말하나 (여호와)",mk:"형광펜으로 칠합니다.",go:[["사 1:20",23,1,1,20],["레 19:3",3,19,19,3]],app:[{t:"'여호와의 말씀이니라(느움)' 찾기",q:"word lex=N>M/\n"},{t:"'여호와께서 이같이 말씀하시되' 찾기",q:"clause\n  word lex=KH\n  < word lex=>MR[\n  < word lex=JHWH/\n"}]},
 "후렴":{k:"refrain",pic:"끝마다 같은 말",mk:"형광펜으로 칠합니다.",go:[["시 42–43편",19,42,43],["암 4장",30,4,4]],app:[{t:"이 본문에서 되풀이되는 말 보기",tool:"반복"},{t:"찬양의 말 '찬송하리로다(바룩)' 찾기",q:"word lex=BRK[ vt=ptcp\n"},{t:"찬양의 말 '찬양하라(할렐루)' 찾기",q:"word lex=HLL[ vt=impv\n"}]},
 "평행":{k:"parallel",pic:"둘째 줄이 쌓임",mk:"두 줄 앞에 A A′를 적습니다.",go:[["사 1:3",23,1,1,3]]},
 "가정":{k:"if",pic:"if",mk:"\"만일\", \"…하면\"에 동그라미를 칩니다.",go:[["사 1:19",23,1,1,19]],app:[{t:"'만일(임)' 찾기",q:"word lex=>M\n"}],hint:"'임'은 물음(…냐)이나 맹세(결코 …않으리라)에도 쓰입니다."},
 "이음말":{k:"conn",pic:"앞뒤를 잇는 말 (∴)",mk:"동그라미를 칩니다.",go:[["레 19:2",3,19,19,2]],app:[{t:"'그러므로(라켄)' 찾기",q:"word lex=LKN\n"},{t:"'그러므로(알 켄)' 찾기",q:"phrase\n  w1:word lex=<L\n  < w2:word lex=KN\n"},{t:"'이제(앗타)' 찾기",q:"word lex=<TH\n"},{t:"'…하기 위하여(러마안)' 찾기",q:"word lex=LM<N\n"},{t:"명령 바로 다음 문장이 '키(이는·왜냐하면)'로 시작하는 곳 찾기",q:"verse\n  c1:clause\n    word vt=impv\n  <: c2:clause\n    =: word lex=KJ\n"}],hint:"'키'는 너무 많아서 명령 바로 뒤에 오는 것만 찾습니다. '앗타'는 때를 말하는 '이제'에도 쓰입니다."},
 "수사적 질문":{k:"rq",pic:"듣는 이가 답함",mk:"여백에 ¿를 적습니다.",go:[["욥 38:4",18,38,38,4]],app:[{t:"물음을 여는 말(…냐·누가·무엇·어찌) 찾기",q:"word sp=inrg|prin\n"}],hint:"앱은 물음 모두를 찾습니다. 대답을 구하지 않는 물음인지는 본문에서 판단하세요."},
 "비유":{k:"simile",pic:"무엇에 빗댔나",mk:"여백에 ≒를 적습니다.",go:[["시 23:1",19,23,23,1]],app:[{t:"'~처럼·~같이(커·커모)' 찾기",q:"word lex=K|KMW\n"}],hint:"시 23:1처럼 '같이' 없이 빗대는 말(은유)은 앱이 찾지 못합니다."},
 "호명":{k:"voc",pic:"누구에게 하는 말 (☞ 이스라엘아)",mk:"부르는 말에 동그라미를 칩니다.",go:[["신 6:4",5,6,6,4],["잠 3:1",20,3,3,1]],app:[{t:"부르는 말(호격) 찾기",q:"phrase function=Voct\n  word\n"}]},
 "언약 공식":{k:"covenant",pic:"하나님과 백성 (하, 백)",mk:"형광펜으로 칠합니다.",go:[["레 26:12",3,26,26,12],["미 6:2",33,6,6,2]],app:[{t:"'하나님이 되다' 찾기",q:"clause\n  w1:word lex=HJH[\n  w2:word lex=>LHJM/\nw1 # w2\n"},{t:"'백성이 되다' 찾기",q:"clause\n  w1:word lex=HJH[\n  w2:word lex=<M/\nw1 # w2\n"},{t:"'변론하다(리브)' 찾기",q:"word lex=RJB[|RJB/\n"}]},
 "상징":{k:"symbol",pic:"본문이 푸는 대로 (7촛대 ※ = 교회)",mk:"여백에 ※를 적습니다."}};
const RT_URL="https://aqedah.github.io/CBSR/tools.json";
let RT_STORY=[], RT_TALK=[], RT_ALL=[], RT_IRONY=[], RT_GEN=[], RT_EX=null, RT_LEAD={}, RT_UPDATED="";
/* 책머리 한 벌 → 앱이 쓰는 모양. 덧붙임이 없는 새 도구가 생겨도 이름·설명·보기는 그대로 보인다 */
function rtBuild(B){ const rows=B.tools.map((t,i)=>{ const x=RT_EXTRA[t.name]||{k:"t"+i,pic:""}; return {...x,s:t.sym,n:t.name,d:t.desc,ex:t.ex,side:t.side}; });
  RT_STORY=rows.filter(r=>r.side==="story"); RT_TALK=rows.filter(r=>r.side!=="story"); RT_ALL=[...RT_STORY,...RT_TALK];
  const kOf=lb=>{ const t=RT_ALL.find(r=>lb===`${r.s} ${r.n}`)||RT_ALL.find(r=>lb.endsWith(" "+r.n)||lb===r.n); return t&&t.k; };
  RT_GEN=B.genres.map(g=>[g.name,g.desc,g.books,g.name==="이야기"?RT_STORY.map(t=>t.k):(g.tools||[]).map(kOf).filter(Boolean)]);
  RT_IRONY=(B.irony||[]).map(x=>[x.kind,x.bible]); RT_EX=B.example||null; RT_LEAD={story:B.storyLead||"",talk:B.talkLead||""}; RT_UPDATED=B.updated||""; }
rtBuild(RT_BOOK);
/* 열 때 한 번, CBSR의 tools.json이 더 새것이면 바꾼다(실패하면 앱 안의 한 벌 그대로) */
let rtFetched=false;
function rtFetchBook(){ if(rtFetched||typeof fetch!=="function") return; rtFetched=true;
  fetch(RT_URL,{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(T=>{ if(!T||!Array.isArray(T.tools)||!T.tools.length||!(String(T.updated||"")>RT_UPDATED)) return;
    rtBuild(T); rtCnt.clear(); const S=view.st; if(S&&S.mode==="start"&&typeof rTab==="function"&&rTab()==="flow"){ const y=scrollY; render(); scrollTo({top:y}); } }).catch(()=>{}); }
const RT_FAR=[["인용","뒤의 성경이 이 본문의 말을 그대로 가져다 씁니다. 누가, 왜 이 말을 집었는지 봅니다.","창 15:6 → 롬 4:3"],["약속","여기서 하신 약속이 어디서 이루어지는지 봅니다. 약속과 이루어짐 사이의 시간도 봅니다.","민 32:17 → 수 22:2–4"],["주제","같은 주제가 성경 전체에서 어떻게 이어지고 자라는지 봅니다.","바벨의 흩으심 → 행 2:6 오순절"],["모형","이 사람이나 이 일이 뒤에 오실 그리스도를 미리 보입니다. 닮은 점과 다른 점을 함께 봅니다.","유월절 양 → 고전 5:7"],["성취","뒤의 성경이 이 본문의 말씀이 이루어졌다고 밝힙니다. 무엇이 누구에게서 이루어졌는지 봅니다.","출 12:46 → 요 19:36"]];
/* 장(章)의 장르 — 책머리 10쪽 표대로. 표에 없는 책·장은 [장르, 덧붙임]으로 */
function rtGenreOf(b,c){
  if(b===2) return c===15?["노래","이야기"]:c<=19?["이야기"]:["율법"];
  if(b===3) return c===10?["이야기"]:["율법"];
  if(b===4) return ["이야기","율법"];
  if(b===5) return c===32?["노래","이야기"]:["율법"];
  if(b===7&&c===5) return ["노래"]; if(b===9&&c===2) return ["노래","이야기"]; if(b===10&&c===22) return ["노래"];
  if(b===1||(b>=6&&b<=17)) return ["이야기"];
  if(b===18||b===20||b===21) return ["지혜"];
  if(b===19||b===25||b===22) return ["노래"];
  if(b===27) return c<=6?["이야기"]:["묵시"];
  if(b===32) return c===2?["예언","노래","이야기"]:["예언","이야기"];
  return ["예언"]; }
function rtGenres(R){ if(!R) return {gs:[],note:""}; const S=new Set(); for(let c=R.c1;c<=R.c2;c++) rtGenreOf(R.b,c).forEach(g=>S.add(g));
  const order=RT_GEN.map(g=>g[0]), gs=[...S].sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  const note={4:"민수기는 표에 따로 없습니다. 이야기와 율법이 섞여 있습니다.",22:"아가는 표에 따로 없습니다. 노래로 보았습니다.",32:"요나서는 예언서(이사야–말라기)에 들지만 거의 이야기로 되어 있습니다. 2장은 요나의 기도(노래)입니다.",27:"다니엘 1–6장은 이야기, 7–12장은 묵시입니다.",2:"출애굽기 1–19장은 이야기(15장은 노래), 20–40장은 율법입니다.",3:"레위기는 율법이고, 10장은 율법 속의 이야기입니다."}[R.b]||"";
  return {gs,note}; }
const rtNT=s=>/(^|[\s·;(])(마|막|눅|요|행|롬|고전|고후|갈|엡|빌|골|살전|살후|딤전|딤후|딛|몬|히|약|벧전|벧후|요일|요이|요삼|유|계) \d/.test(s||"");
const rtMd=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const rtRec=R=>{ const G=rtGenres(R), set=new Set(); G.gs.forEach(g=>{ const x=RT_GEN.find(y=>y[0]===g); if(x) x[3].forEach(k=>set.add(k)); }); return set; };
function rtRow(t,rec){ const S=view.st, open=S.rtOpen===t.k;
  const go=(t.go||[]).map(([lb,b,c1,c2,v])=>`<button class="rtgo" data-rtgo="${b}:${c1}:${c2}:${v||0}">${esc(lb)} 열기</button>`).join("");
  const app=(t.app||[]).map((a,i)=>`<button class="btn small${a.frame&&S.rtFrame?" on":""}" data-rtapp="${t.k}:${i}">${esc(a.t)}${a.q?` <span class="rtn" data-rtn="${t.k}:${i}"></span> ›`:""}</button>`).join("");
  return `<details class="rtrow${rec.has(t.k)?" rec":""}" data-rtk="${t.k}"${open?" open":""}><summary><span class="rtsym" aria-hidden="true">${esc(t.s)}</span><span class="rtnm"><b>${esc(t.n)}</b><small>${esc(t.pic)}</small></span><span class="rttags">${rec.has(t.k)?`<span class="rttag">장르 추천</span>`:""}${(t.app||[]).some(a=>a.q)?`<span class="rtcnt" data-rtcnt="${t.k}">관련 낱말 …</span>`:t.app?`<span class="rttag app">앱으로</span>`:""}</span></summary>
   <div class="rtbody"><p>${rtMd(t.d)}</p>${t.k==="irony"?`<div class="rtirony">${RT_IRONY.map(([a,c])=>`<div><b>${esc(a)}</b><p>${esc(c)}${rtNT(c)?` <small class="rtnt">(신약)</small>`:""}</p></div>`).join("")}</div>`:""}${t.mk?`<p><span class="rtk">표시</span>${esc(t.mk)}</p>`:""}<p><span class="rtk">보기</span>${esc(t.ex)}${rtNT(t.ex)?` <small class="rtnt">(신약 보기는 이 앱의 원문 자료(구약 히브리어)에 없어 열 수 없습니다)</small>`:""}</p>${go?`<div class="rtgos">${go}</div>`:""}
   ${app?`<div class="rtapp"><span class="label">이 본문에서 찾기 — <b>현재 ${esc(rChLabel())}</b>${(t.app||[]).some(a=>a.q)?" · 숫자는 그 낱말 모양이 나온 절 수":""}</span><div class="row">${app}</div><p class="lead">${t.hint?esc(t.hint)+" ":""}앱은 원문의 낱말 모양만 찾습니다. 숫자가 0이어도 이 도구가 안 쓰였다는 뜻은 아니고, 숫자가 커도 중요하다는 뜻은 아닙니다. 해당하는지는 본문을 읽고 판단하세요.</p></div>`:""}
   ${t.k==="frame"&&S.rtFrame?rtFrameHTML():""}</div></details>`; }
/* [ ] 틀 — 범위의 처음 두 절과 마지막 두 절에 함께 나오는 낱말(기능어 뺌) */
function rtFrameHTML(){ const S=view.st; if(!S.R) return ""; const V=spanVerses([rSpan(S.R)]); const keys=[], byK=new Map();
  for(const vi of V){ const x=SD.V[vi], k=x[1]+":"+x[2]; if(!byK.has(k)){ byK.set(k,[]); keys.push(k); } byK.get(k).push(vi); }
  if(keys.length<5) return `<p class="lead">절이 너무 적어(${keys.length}절) 처음과 끝을 맞대 볼 수 없습니다. 범위를 넓혀 보세요.</p>`;
  const lexOf=ks=>{ const M=new Map(); ks.forEach(k=>byK.get(k).forEach(vi=>{ const [, , , , ,s,n]=SD.V[vi]; for(let j=s;j<s+n;j++){ const li=SD.wl[j]; if(UX_FN.has(SD.L[li][2])) continue; if(!M.has(li)) M.set(li,j); } })); return M; };
  const A=lexOf(keys.slice(0,2)), Z=lexOf(keys.slice(-2)), both=[...A.keys()].filter(li=>Z.has(li));
  const ref=k=>`${PLAN.abbr[S.R.b-1]} ${k}`;
  return `<div class="rtframe">${toolRule(`처음 두 절(${ref(keys[0])}, ${keys[1].split(":")[1]})과 마지막 두 절(${ref(keys[keys.length-2])}, ${keys[keys.length-1].split(":")[1]})에 함께 나오는 낱말을 모았습니다(전치사·접속사·관사 같은 기능어는 뺌). ${both.length}개.`,"처음과 끝이 정말 맞물려 그 사이를 한 단락으로 묶는지는 본문을 읽고 판단하세요. 범위(장)를 바꾸면 다시 맞대 봅니다.")}
    ${both.length?`<ul class="rtfl">${both.map(li=>{ const a=A.get(li), z=Z.get(li); return `<li><span class="heb">${esc(SD.L[li][0])}</span> ${esc(lexGloss(li))} <button class="qlink" data-svi="${SD.vOf[a]}" data-swj="${a}">${esc(sRef(SD.vOf[a]))}</button> ⫽ <button class="qlink" data-svi="${SD.vOf[z]}" data-swj="${z}">${esc(sRef(SD.vOf[z]))}</button> <button class="btn small ghost rtfm" data-rtfm="${a}:${z}:${li}">${window.nbActive&&nbActive()?"노트에 담기":"메모"}</button></li>`; }).join("")}</ul>`:`<p class="lead">처음과 끝에 함께 나오는 낱말이 없습니다.</p>`}</div>`; }
/* '한 본문에 여러 도구'(책머리) — 줄마다 그 도구 펼치기와 그 절 열기 */
function rtExHTML(){ const E=RT_EX; if(!E||!E.lines) return ""; const m=/^(\S+)\s+(\d+):(\d+)/.exec((E.head.split(":").slice(1).join(":")||"").trim()), b=m?PLAN.abbr.indexOf(m[1])+1:0;
  return `<div class="rtex"><b>${esc(E.head)}</b>${E.lead?`<p class="lead">${rtMd(E.lead)}</p>`:""}<ul>${E.lines.map(l=>{ const t=RT_ALL.find(r=>l.tool===`${r.s} ${r.n}`||l.tool.endsWith(" "+r.n)), cv=/\((\d+):(\d+)\)/.exec(l.text);
    return `<li>${t?`<button class="rtchip" data-rtopen="${t.k}"><span>${esc(t.s)}</span>${esc(t.n)}</button>`:`<b>${esc(l.tool)}</b>`} <span>${rtMd(l.text)}</span>${b>0&&cv?` <button class="rtgo" data-rtgo="${b}:${cv[1]}:${cv[1]}:${cv[2]}">${esc(m[1])} ${cv[1]}:${cv[2]} 열기</button>`:""}</li>`; }).join("")}</ul></div>`; }
/* 도구 옆 '후보 수' — 지금 범위에서 그 도구의 검색식을 조용히 돌려 찾은 절 수를 센다(같은 엔진, 주 스레드, 하나씩 나눠). 언제나 '후보'다 */
const rtCnt=new Map();
function rtCountKey(q){ const S=view.st; return S.R?JSON.stringify(rSpan(S.R))+"|"+q:null; }
function rtCountOne(q){ const S=view.st, key=rtCountKey(q); if(!key) return null; if(rtCnt.has(key)) return rtCnt.get(key);
  if(!SD.loaded.has(S.R.b)) return null; let v=null; try{ const P=qParse(q); if(!P.err) v=new Set(qHits(qRun(P,[rSpan(S.R)],5000)).keys()); }catch(e){ v=null; } rtCnt.set(key,v); return v; }
function rtCountFill(){ const S=view.st; if(!S.R||!document.querySelector("[data-rtcnt]")) return; const at=JSON.stringify(rSpan(S.R));
  const jobs=[...document.querySelectorAll(".rtrow[data-rtk]")].map(d=>RT_ALL.find(t=>t.k===d.dataset.rtk)).filter(t=>t&&(t.app||[]).some(a=>a.q));
  const step=()=>{ const t=jobs.shift(); if(!t||!S.R||JSON.stringify(rSpan(S.R))!==at) return; const U=new Set(); let ok=true;
    t.app.forEach((a,i)=>{ if(!a.q) return; const v=rtCountOne(a.q); if(!v){ ok=false; return; } v.forEach(x=>U.add(x)); const el=document.querySelector(`[data-rtn="${t.k}:${i}"]`); if(el){ el.textContent=v.size; el.classList.toggle("zero",!v.size); } });
    const el=document.querySelector(`[data-rtcnt="${t.k}"]`); if(el){ if(ok){ el.textContent=`관련 낱말 ${U.size}곳`; el.classList.toggle("zero",!U.size); el.title=U.size?`지금 범위에서 이 도구와 관련된 낱말 모양이 나온 절 ${U.size}곳 — 그 도구가 쓰였는지는 본문에서 판단하세요`:"관련 낱말 모양이 없을 뿐, 이 도구가 쓰이지 않았다는 뜻은 아닙니다. 본문에서 직접 보세요."; } else el.textContent="앱으로"; }
    if(jobs.length) setTimeout(step,0); };
  setTimeout(step,30); }
function renderReadTools(){ rtFetchBook(); const S=view.st, R=S.R, G=rtGenres(R), rec=rtRec(R);
  if(!S.rtSide) S.rtSide=G.gs.length&&!G.gs.includes("이야기")?"talk":"story";
  const side=S.rtSide, L=side==="story"?RT_STORY:RT_TALK;
  let h=`<p class="lead rlead">살펴볼 곳은 <b>현재 ${esc(rChLabel())}</b>입니다. <button class="rhere" id="rPickScope">범위 바꾸기</button></p>`;
  h+=`<div class="rtgen"><div class="rtgh"><span class="label">이 본문의 장르</span><b>${G.gs.map(esc).join(" · ")||"—"}</b></div>${G.note?`<p class="lead rtgnote">${esc(G.note)}</p>`:""}
    <span class="label">손에 드는 도구 <small>— 누르면 아래에서 펼쳐집니다</small></span>${G.gs.map(g=>{ const x=RT_GEN.find(y=>y[0]===g); return `<div class="rtchips"><b class="rtcg">${g}</b>${g==="이야기"?`<button class="rtchip" data-rtall="story"><span>${RT_STORY.length}</span>이야기를 읽는 ${RT_STORY.length}가지 도구</button>`:x[3].map(k=>{ const t=RT_ALL.find(y=>y.k===k); return `<button class="rtchip" data-rtopen="${t.k}"><span>${esc(t.s)}</span>${esc(t.n)}</button>`; }).join("")}</div>`; }).join("")}
    <details class="mdet rtgall"${S.rtGenAll?" open":""}><summary>성경의 장르 일곱 가지</summary><p class="lead">장르에 따라 손에 드는 도구가 다릅니다. 한 책 안에서도 섞입니다. 이야기 속에 노래가 있고(출 15장, 삼상 2장), 율법 속에 이야기가 있습니다(레 10장).</p><p class="lead">이 앱의 원문은 구약 히브리어(BHSA)입니다. 편지와 신약의 보기는 '앱으로 찾기'를 쓸 수 없습니다.</p><div class="rtgl">${RT_GEN.map(([n,d,bk,ks])=>`<div class="rtg${G.gs.includes(n)?" on":""}"><b>${n}</b><p>${esc(d)}</p><small>${esc(bk)}</small><div class="rtgt">${n==="이야기"?`<span>이야기를 읽는 ${RT_STORY.length}가지 도구</span>`:ks.map(k=>{ const t=RT_ALL.find(x=>x.k===k); return `<span>${esc(t.s)} ${esc(t.n)}</span>`; }).join("")}</div></div>`).join("")}</div></details></div>`;
  h+=`<h3 class="rth">앱이 찾아 주는 것 <small>원문 자료(BHSA)로 되풀이·말하는 이·장면·흐름·인물을 모아 줍니다</small></h3><div class="rgrid rmini">${R_FLOWT.filter(x=>x[0]!=="theory").map(x=>rTile([x[0],x[1],({"tool:반복":"자주 나온 낱말","tool:화자":"누가 말하나","tool:장면":"때·곳의 단서","tool:전환":"문장 꼴의 변화","tool:인물":"등장인물"})[x[0]]||x[2],x[3]])).join("")}</div>`;
  h+=`<h3 class="rth">읽는 도구 ${RT_ALL.length}가지 <small>돋보기 — 오늘 본문 안을 가까이 봅니다</small></h3>
    <div class="seg sseg rtside">${[["story",`이야기를 읽는 ${RT_STORY.length}가지`],["talk",`대화를 읽는 ${RT_TALK.length}가지`]].map(([k,n])=>`<button aria-checked="${side===k}" data-rtside="${k}">${n}</button>`).join("")}</div>
    <p class="lead rsub">${rtMd(RT_LEAD[side]||"")}</p>
    <div class="rtlist">${L.map(t=>rtRow(t,L.every(x=>rec.has(x.k))?new Set():rec)).join("")}</div>
    <p class="lead rtboth">● 열쇠말, [ ] 틀, ▲ 전환, ?! 아이러니는 이야기와 말 모두에서 씁니다.</p>${rtExHTML()}`;
  h+=`<h3 class="rth">멀리 보기 <small>망원경 — 오늘 본문에서 성경 전체로</small></h3><details class="mdet rtfar"${S.rtFar?" open":""}><summary>'성경 전체로'의 다섯 갈래</summary><p class="lead">오늘 본문에서 성경 전체로 나가는 길을 보여 줍니다. 도구와는 다릅니다.</p><div class="rtgl">${RT_FAR.map(([n,d,e])=>`<div class="rtg"><b>${n}</b><p>${esc(d)}</p><small>보기: ${esc(e)}</small></div>`).join("")}</div>
    <div class="rtlens"><div><b>도구: 돋보기</b><p>오늘 본문 안을 가까이 봅니다. 읽기 전에 받아 들고, 읽으면서 씁니다. 찾는 사람은 나입니다.</p></div><div><b>다섯 갈래: 망원경</b><p>오늘 본문에서 성경 전체를 멀리 봅니다. 다 읽은 뒤 눈여겨볼 것 다음에 놓입니다. 이 책이 길을 알려 줍니다.</p></div></div><p class="lead">가까이 보고, 멀리 봅니다. 오늘 한 장이 성경 전체의 어디에 서 있는지 보입니다.</p></details>`;
  h+=`<div class="rgrid g2" style="margin-top:12px">${rTile(R_FLOWT.find(x=>x[0]==="theory"))}</div>`;
  return h; }
/* 앱으로 찾기 → 검색 화면(같은 엔진). 카드로 담기는 식은 카드로, 아니면 검색식 칸으로 */
function rtRun(text,label,tool){ const S=view.st; S.wide=false; S.rtTool=tool||null; const C=qcFromText(text);
  if(C){ S.qc=C; qcSync(); S.qui="card"; S.qEdit=false; } else { S.qui="adv"; S.qEdit=true; S.qMode="text"; S.qt=text; const P=qParse(text); if(!P.err) S.qb=qFromParse(P.root,P); }
  S.qkey=null; S.qres=null; S.qPending=null; S.fromText=null; S.rtFrom=label; S.mode="query"; S.rmode="query"; qExec(); render(); setTimeout(()=>document.getElementById("qResults")?.scrollIntoView({block:"start"}),60); }
function rtOpen(b,c1,c2,v){ const S=view.st, oldR=S.R&&{...S.R}, y0=scrollY; const go=()=>{ const k=(c,vv)=>(SD.ref.get(b+"-"+c+"-"+vv)||[])[0]; const vi=k(c1,v||1)??k(c1,0); if(vi==null){ toast("그 절을 찾지 못했습니다."); return; } if(c2!==c1) setRange({b,c1,c2}); gotoVerse(vi); if(S.back){ S.back.R=oldR; S.back.y=y0; S.back.label="읽는 도구"; } scrollTo({top:0}); if(window.setNav) setNav("text"); }; if(SD.loaded.has(b)) go(); else loadBook(b).then(go); }
function bindReadTools(m){ const S=view.st; if(rTab()!=="flow") return; const rr=()=>{ const y=scrollY; render(); scrollTo({top:y}); };
  m.querySelectorAll("[data-rtside]").forEach(b=>b.onclick=()=>{ S.rtSide=b.dataset.rtside; S.rtOpen=null; rr(); });
  m.querySelectorAll(".rtrow").forEach(d=>d.addEventListener("toggle",()=>{ if(d.open) S.rtOpen=d.dataset.rtk; else if(S.rtOpen===d.dataset.rtk) S.rtOpen=null; }));
  m.querySelectorAll("[data-rtopen]").forEach(b=>b.onclick=()=>{ const k=b.dataset.rtopen; S.rtSide=RT_STORY.some(t=>t.k===k)?"story":"talk"; S.rtOpen=k; render(); const el=document.querySelector(`.rtrow[data-rtk="${k}"]`); if(el) el.scrollIntoView({block:"start"}); });
  m.querySelectorAll("[data-rtall]").forEach(b=>b.onclick=()=>{ S.rtSide=b.dataset.rtall; S.rtOpen=null; render(); document.querySelector(".rtside")?.scrollIntoView({block:"start"}); });
  m.querySelectorAll(".rtgall").forEach(d=>d.ontoggle=()=>{ S.rtGenAll=d.open; }); m.querySelectorAll(".rtfar").forEach(d=>d.ontoggle=()=>{ S.rtFar=d.open; });
  m.querySelectorAll("[data-rtgo]").forEach(b=>b.onclick=()=>{ const [bk,c1,c2,v]=b.dataset.rtgo.split(":").map(Number); rtOpen(bk,c1,c2,v); });
  m.querySelectorAll("[data-rtfm]").forEach(b=>b.onclick=()=>{ const [a,z,li]=b.dataset.rtfm.split(":").map(Number), vi=SD.vOf[a], anchor=anchorVerse(vi);
    openAnnotEditor("verse",vi,{_new:true,anchor,key:anKey("verse",anchor),tags:["틀"],observation:`[ ] 틀 후보: '${lexGloss(li)}'(${SD.L[li][0]}) — 처음 ${sRef(vi)} ⫽ 끝 ${sRef(SD.vOf[z])}\n`}); });
  m.querySelectorAll("[data-rtapp]").forEach(b=>b.onclick=()=>{ const [k,i]=b.dataset.rtapp.split(":"), t=RT_ALL.find(x=>x.k===k), a=t&&t.app[+i]; if(!a) return;
    if(a.tool){ S.mode="tool"; S.tool=a.tool; S.sub=""; S.godv=null; if(S.range==="all") S.range="book"; S.rmode="tool"; render(); scrollTo({top:0}); return; }
    if(a.cmp){ const x=R_START.find(y=>y.k==="compare"); S.mode=x.go.mode; S.rmode=S.mode; render(); scrollTo({top:0}); return; }
    if(a.frame){ S.rtFrame=!S.rtFrame; S.rtOpen=k; rr(); return; }
    if(a.q) rtRun(a.q,`${t.s} ${t.n} — ${a.t}`,{s:t.s,n:t.n}); });
  rtCountFill(); }
