/* ===== 읽는 도구 (2026-11-26 목사님) — CBSR 체험판 책머리 6–11쪽을 연구 탭으로
   · 이야기를 읽는 열한 가지 도구 / 대화를 읽는 열한 가지 도구 / 성경의 장르 / '성경 전체로'의 다섯 갈래
   · 글(설명·표시·보기)은 책 그대로 옮긴다. 앱이 원문 자료로 도울 수 있는 도구에만 '앱으로 찾기'를 단다.
     앱은 낱말 모양만 찾으므로(후보), 그것이 그 도구에 해당하는지는 언제나 본문에서 판단한다.
   · 앞서 있던 흐름 도구(반복·화자·장면·전환·인물)는 '앱이 찾아 주는 것'으로 그대로 두고, 해당하는 읽는 도구에서도 이어 준다. ===== */
const RT_STORY=[
 {k:"key",s:"●",n:"열쇠말",pic:"한 낱말이 끝까지",d:"**한 낱말이 본문 전체를 이끕니다.** 그 말이 나올 때마다 표시해 두면 줄기가 보입니다. 같은 단어가 서로 다른 말로 번역된 곳에는 〈 〉 안에 원래 낱말을 적었습니다.",mk:"동그라미를 치고, 〈 〉의 낱말은 그 옆에 작게 적습니다.",ex:"창 29–31장의 '섬기다·일하다'. 야곱의 20년 내내 이 말이 나옵니다.",go:[["창 29–31장",1,29,31]],app:[{t:"이 본문에서 되풀이되는 낱말 보기",tool:"반복"}],hint:"원문에서 같은 낱말이면 번역이 달라도 한 줄에 모입니다."},
 {k:"rep",s:"◆",n:"반복",pic:"무엇이 달라지나 (A′ A″ A‴)",d:"같은 말이나 장면이 거듭됩니다. **같은 말을 힘주어 되풀이하는지, 무엇이 달라지는지** 봅니다.",mk:"동그라미, 긴 말은 물결 밑줄을 긋고 ¹²³을 붙입니다.",ex:"창 5장의 \"죽었더라\" 여덟 번.",go:[["창 5장",1,5,5]],app:[{t:"이 본문에서 되풀이되는 말 보기",tool:"반복"}]},
 {k:"climax",s:"↗",n:"점층",pic:"갈수록 무겁게",d:"내용이 되풀이되면서 점점 심화됩니다. **마지막이 가장 무겁습니다.**",mk:"절 앞에 1 2 3을 적습니다.",ex:"창 22:2 \"네 아들 네 사랑하는 독자 이삭\". '네 아들'에서 '네 사랑하는 독자', 다시 '이삭'으로 좁혀질수록 그 명령이 더 무겁게 다가옵니다.",go:[["창 22:2",1,22,22,2]]},
 {k:"contrast",s:"⇔",n:"대조",pic:"나란히 놓고 비교 (A⇔B)",d:"두 대상을 나란히 놓고 비교합니다. **무엇과 무엇을 나란히 놓았는지** 먼저 찾습니다.",mk:"짝을 이루는 절 앞에 A A를 적습니다.",ex:"출 1:12 바로의 계획과 그 결과.",go:[["출 1:12",2,1,1,12]]},
 {k:"frame",s:"[ ]",n:"틀",pic:"한 단락으로 묶음 (처음, 끝)",d:"처음과 끝이 맞물려 하나로 묶입니다. **처음과 끝, 그 사이가 한 단락을 이룹니다.**",mk:"처음과 끝에 [ ]를 칩니다.",ex:"시 8:1 [여호와 우리 주여] ⫽ 8:9 [여호와 우리 주여]",go:[["시 8:1",19,8,8,1],["시 8:9",19,8,8,9]],app:[{t:"이 본문의 처음과 끝 맞대 보기",frame:1}]},
 {k:"type",s:"∽",n:"전형장면",pic:"같은 틀, 다른 장면",d:"익숙한 장면의 틀이 다시 나옵니다. 그러나 항상 같지는 않습니다. **달라진 장면이 뜻을 드러냅니다.**",mk:"같은 틀의 장면 앞에 A A′를 적습니다.",ex:"우물가의 만남: 창 24장; 29장; 출 2장.",go:[["창 24장",1,24,24],["창 29장",1,29,29],["출 2장",2,2,2]],app:[{t:"두 본문 나란히 비교하기",cmp:1}]},
 {k:"turn",s:"▲",n:"전환",pic:"흐름이 돌아섬",d:"이야기의 흐름이 **여기서 극적으로 바뀝니다.**",mk:"여백에 ▲를 적고, 장면이 바뀌는 곳에는 ┄ 점선을 긋습니다.",ex:"창 8:1 \"하나님이 노아와 … 기억하사\".",go:[["창 8:1",1,8,8,1]],app:[{t:"서술 흐름이 바뀌는 단서",tool:"전환"},{t:"장면이 바뀌는 단서",tool:"장면"}]},
 {k:"inner",s:"○",n:"속마음",pic:"겉말과 속마음",d:"본문이 등장인물의 속마음을 열어 독자에게 알려줍니다. 다른 사람들은 알지 못합니다. **그가 겉으로 한 말과 비교하여 읽습니다.**",mk:"빗금 형광펜을 칠합니다.",ex:"삼상 18:11 \"그가 스스로 이르기를\".",go:[["삼상 18:11",9,18,18,11]],app:[{t:"'마음에(속으로) 말하다' 찾기",q:"clause\n  w1:word lex=>MR[\n  w2:word lex=LB/|LBB/\nw1 # w2\n"}]},
 {k:"silence",s:"◎",n:"침묵",pic:"대답이 없음",d:"말해야 할 사람이 말하지 않습니다. 대답이 없다는 것까지만 봅니다.",mk:"여백에 ◎를 적습니다.",ex:"레 10:3 \"아론이 잠잠하니\".",go:[["레 10:3",3,10,10,3]],app:[{t:"'잠잠하다' 낱말 찾기",q:"word lex=DMM[|XRC[|XCH[\n"}],hint:"'잠잠하다'라는 말이 없는 침묵(대답할 자리에 대답이 없음)은 앱이 찾지 못합니다. 본문을 읽으며 보세요."},
 {k:"ellipsis",s:"⋯",n:"생략",pic:"빠진 말 (∧)",d:"나올 것으로 예상한 말이 **한 대목에서 빠집니다.** 빠진 말과 뒤따르는 반응을 함께 봅니다.",mk:"빠진 자리에 ∧, 더해진 말에 +를 적습니다.",ex:"눅 15:21 탕자가 준비한 말(15:19)에서 \"나를 품꾼의 하나로 보소서\"가 빠지고, 곧바로 아버지가 말합니다(15:22).",app:[{t:"준비한 말과 실제 한 말 비교하기",cmp:1}]},
 {k:"irony",s:"?!",n:"아이러니",pic:"어긋남 (겉, 속)",d:"**겉과 속이 어긋납니다.** 세 가지가 있습니다.",mk:"여백에 ?!를 적습니다.",ex:"삿 6:12 포도주 틀에 숨은 이를 \"큰 용사여\".",go:[["삿 6:12",7,6,6,12]]}];
const RT_IRONY=[["반대로 말합니다","소풍 가는 날 비가 오는데 \"날씨 참 좋다\"","마 27:29 로마 군인이 예수님께 \"유대인의 왕이여 평안할지어다\""],["정반대의 결과가 옵니다","늦지 않으려고 지름길로 갔는데 더 늦었다","에 7:10 하만이 모르드개를 매달려던 나무에 자기가 달립니다."],["독자는 알고 인물은 모릅니다","깜짝 생일잔치가 준비된 줄 모르고 친구가 서운해한다","창 22:1 \"하나님이 아브라함을 시험하시려고\"."]];
const RT_TALK=[
 {k:"word",s:"\" \"",n:"말씀 공식",pic:"누가 말하나 (여호와)",d:"말씀하는 분이나 그 말의 권위와 신뢰성을 알리는 정해진 표현입니다. 말을 열거나, 앞서 한 말을 확인하며 맺습니다.",mk:"형광펜으로 칠합니다.",ex:"출 12:1 \"여호와께서 애굽 땅에서 모세와 아론에게 일러 말씀하시되\" · 사 1:20 \"여호와의 입의 말씀이니라\".",go:[["출 12:1",2,12,12,1],["사 1:20",23,1,1,20]],app:[{t:"'여호와의 말씀이니라(느움)' 찾기",q:"word lex=N>M/\n"},{t:"'여호와께서 이같이 말씀하시되' 찾기",q:"clause\n  word lex=KH\n  < word lex=>MR[\n  < word lex=JHWH/\n"},{t:"누가 말하나 (화자)",tool:"화자"}]},
 {k:"refrain",s:"♪",n:"후렴",pic:"끝마다 같은 말",d:"단락 끝마다 같은 말이 돌아옵니다. 노래의 마디가 나뉘고, 반복해서 부를수록 여운과 감정이 쌓입니다.",mk:"형광펜으로 칠합니다.",ex:"시 42:5, 11; 43:5 \"내 영혼아 네가 어찌하여 낙심하며\" · 암 4:6, 8 \"너희가 내게로 돌아오지 아니하였느니라\".",go:[["시 42–43편",19,42,43],["암 4장",30,4,4]],app:[{t:"이 본문에서 되풀이되는 말 보기",tool:"반복"}]},
 {k:"parallel",s:"∥",n:"평행",pic:"둘째 줄이 쌓임",d:"두 줄이 서로 호응하거나 반대 뜻으로 나타납니다. 히브리 시의 특징이며, **둘째 줄이 첫째 줄에서 무엇을 더 쌓는지 봅니다.**",mk:"두 줄 앞에 A A′를 적습니다.",ex:"사 1:3 \"소는 그 임자를 알고 나귀는 그 주인의 구유를 알건마는 ⫽ 이스라엘은 알지 못하고 나의 백성은 깨닫지 못하는도다\".",go:[["사 1:3",23,1,1,3]]},
 {k:"if",s:"if",n:"가정",pic:"if",d:"만일 …하면 …하리라 하는 꼴입니다. **두 길과 그 끝이 나란히 놓입니다.**",mk:"\"만일\", \"…하면\"에 동그라미를 칩니다.",ex:"사 1:19–20 \"너희가 즐겨 순종하면 … 거절하여 배반하면\".",go:[["사 1:19",23,1,1,19]],app:[{t:"'만일(임)' 찾기",q:"word lex=>M\n"}],hint:"'임'은 물음(…냐)이나 맹세(결코 …않으리라)에도 쓰입니다."},
 {k:"rq",s:"¿",n:"수사적 질문",pic:"듣는 이가 답함",d:"대답을 구하지 않는 물음입니다. **듣는 사람이 스스로 답하게 합니다.**",mk:"여백에 ¿를 적습니다.",ex:"롬 8:31 \"누가 우리를 대적하리요\" · 욥 38:4 \"네가 어디 있었느냐\".",go:[["욥 38:4",18,38,38,4]],app:[{t:"물음을 여는 말(…냐·누가·무엇·어찌) 찾기",q:"word sp=inrg|prin\n"}],hint:"앱은 물음 모두를 찾습니다. 대답을 구하지 않는 물음인지는 본문에서 판단하세요."},
 {k:"simile",s:"≒",n:"비유",pic:"무엇에 빗댔나",d:"하나님이나 사람을 다른 것에 빗대어 상상력을 자극하고 독자에게 공감을 유도합니다. **무엇을 무엇에 빗댔는지, 어디까지 닮았는지 봅니다.**",mk:"여백에 ≒를 적습니다.",ex:"시 23:1 \"여호와는 나의 목자시니\".",go:[["시 23:1",19,23,23,1]],app:[{t:"'~처럼·~같이(커·커모)' 찾기",q:"word lex=K|KMW\n"}],hint:"시 23:1처럼 '같이' 없이 빗대는 말(은유)은 앱이 찾지 못합니다."},
 {k:"voc",s:"☞",n:"호명",pic:"누구에게 하는 말 (☞ 이스라엘아)",d:"듣는 사람을 이름이나 호칭으로 부릅니다. 누구에게 하는 말인지가 정해집니다.",mk:"부르는 말에 동그라미를 칩니다.",ex:"신 6:4 \"이스라엘아 들으라\" · 잠 3:1 \"내 아들아\".",go:[["신 6:4",5,6,6,4],["잠 3:1",20,3,3,1]],app:[{t:"부르는 말(호격) 찾기",q:"phrase function=Voct\n  word\n"}]},
 {k:"chiasm",s:"×",n:"교차",pic:"가운데를 보라 (A B B′ A′)",d:"말이 A–B–B′–A′로 되짚어 돌아옵니다. **대응하는 부분을 맞대어 보고, 가운데 무엇이 놓였는지 살펴보세요.**",mk:"절 앞에 A B B′ A′를 적습니다.",ex:"사 6:10 마음 – 귀 – 눈 – 눈 – 귀 – 마음.",go:[["사 6:10",23,6,6,10]]},
 {k:"covenant",s:"∞",n:"언약 공식",pic:"하나님과 백성 (하, 백)",d:"\"나는 너희 하나님, 너희는 내 백성\". 하나님과 백성의 관계를 정하는 말이 성경 처음부터 끝까지 이어집니다.",mk:"형광펜으로 칠합니다.",ex:"레 26:12 \"너희의 하나님이 되고 너희는 내 백성이 될 것이니라\".",go:[["레 26:12",3,26,26,12]],app:[{t:"'하나님이 되다' 찾기",q:"clause\n  w1:word lex=HJH[\n  w2:word lex=>LHJM/\nw1 # w2\n"},{t:"'백성이 되다' 찾기",q:"clause\n  w1:word lex=HJH[\n  w2:word lex=<M/\nw1 # w2\n"}]},
 {k:"symbol",s:"※",n:"상징",pic:"본문이 푸는 대로 (7촛대 ※ = 교회)",d:"숫자, 짐승, 색, 이름이 다른 것을 가리킵니다. 스스로 풀어내기 전에, **본문이 무어라고 풀어 주는지부터 봅니다.**",mk:"여백에 ※를 적습니다.",ex:"계 1:20 \"일곱 별은 일곱 교회의 사자요 일곱 촛대는 일곱 교회니라\"."},
 {k:"doxology",s:"☆",n:"송영",pic:"영광으로 닫음",d:"하나님께 영광을 돌리며 단락을 닫습니다.",mk:"형광펜으로 칠합니다.",ex:"시 89:52 \"여호와를 영원히 찬송할지어다 아멘 아멘\" · 롬 11:36 \"… 그에게 영광이 세세에 있을지어다 아멘\".",go:[["시 89:52",19,89,89,52]],app:[{t:"'찬송하리로다(바룩)' 찾기",q:"word lex=BRK[ vt=ptcp\n"},{t:"'찬양하라(할렐루)' 찾기",q:"word lex=HLL[ vt=impv\n"}]}];
const RT_ALL=[...RT_STORY,...RT_TALK];
const RT_GEN=[
 ["이야기","서술자가 일어난 일을 들려줍니다. 말과 행동, 장면이 바뀌는 자리를 봅니다.","창세기, 여호수아–에스더, 복음서, 사도행전",RT_STORY.map(t=>t.k)],
 ["율법","하나님이 백성에게 명령하십니다. 명령과 그 까닭, 조건을 봅니다.","출 20–40장, 레위기, 신명기",["word","if","voc"]],
 ["노래","부르짖음과 찬양입니다. 우리 모두의 감정이기도 합니다.","시편, 애가, 출 15장, 삼상 2장",["parallel","refrain","doxology"]],
 ["지혜","삶의 이치를 가르칩니다.","잠언, 욥기, 전도서",["parallel","simile","rq","voc"]],
 ["예언","선지자가 하나님의 말씀을 전합니다.","이사야–말라기",["word","covenant","chiasm","rq"]],
 ["편지","교회나 개인에게 가르침과 권면을 전합니다.","로마서–유다서",["rq","voc","doxology"]],
 ["묵시","환상과 상징으로 하나님의 일을 보여 줍니다.","다니엘 7–12장, 요한계시록",["symbol","simile","refrain"]]];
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
const rtMd=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const rtRec=R=>{ const G=rtGenres(R), set=new Set(); G.gs.forEach(g=>{ const x=RT_GEN.find(y=>y[0]===g); if(x) x[3].forEach(k=>set.add(k)); }); return set; };
function rtRow(t,rec){ const S=view.st, open=S.rtOpen===t.k;
  const go=(t.go||[]).map(([lb,b,c1,c2,v])=>`<button class="rtgo" data-rtgo="${b}:${c1}:${c2}:${v||0}">${esc(lb)} 열기</button>`).join("");
  const app=(t.app||[]).map((a,i)=>`<button class="btn small${a.frame&&S.rtFrame?" on":""}" data-rtapp="${t.k}:${i}">${esc(a.t)}${a.q?" ›":""}</button>`).join("");
  return `<details class="rtrow${rec.has(t.k)?" rec":""}" data-rtk="${t.k}"${open?" open":""}><summary><span class="rtsym" aria-hidden="true">${esc(t.s)}</span><span class="rtnm"><b>${esc(t.n)}</b><small>${esc(t.pic)}</small></span><span class="rttags">${rec.has(t.k)?`<span class="rttag">장르 추천</span>`:""}${t.app?`<span class="rttag app">앱으로</span>`:""}</span></summary>
   <div class="rtbody"><p>${rtMd(t.d)}</p>${t.k==="irony"?`<div class="rtirony">${RT_IRONY.map(([a,b,c])=>`<div><b>${esc(a)}</b><p><span class="rtk">생활 속</span>${esc(b)}</p><p><span class="rtk">성경</span>${esc(c)}</p></div>`).join("")}</div>`:""}<p><span class="rtk">표시</span>${esc(t.mk)}</p><p><span class="rtk">보기</span>${esc(t.ex)}</p>${go?`<div class="rtgos">${go}</div>`:""}
   ${app?`<div class="rtapp"><span class="label">앱으로 찾기 — <b>현재 ${esc(rChLabel())}</b>에서</span><div class="row">${app}</div><p class="lead">${t.hint?esc(t.hint)+" ":""}앱은 원문의 낱말 모양만 찾습니다. 그것이 이 도구에 해당하는지는 본문을 읽고 판단하세요.</p></div>`:""}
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
function renderReadTools(){ const S=view.st, R=S.R, G=rtGenres(R), rec=rtRec(R);
  if(!S.rtSide) S.rtSide=G.gs.length&&!G.gs.includes("이야기")?"talk":"story";
  const side=S.rtSide, L=side==="story"?RT_STORY:RT_TALK;
  let h=`<p class="lead rlead">살펴볼 곳은 <b>현재 ${esc(rChLabel())}</b>입니다. 다른 본문을 보려면 <button class="rhere" id="rPickText">여기</button>를 눌러 고르세요.</p>`;
  h+=`<div class="rtgen"><div class="rtgh"><span class="label">이 본문의 장르</span><b>${G.gs.map(esc).join(" · ")||"—"}</b></div>${G.note?`<p class="lead rtgnote">${esc(G.note)}</p>`:""}
    <span class="label">손에 드는 도구 <small>— 누르면 아래에서 펼쳐집니다</small></span>${G.gs.map(g=>{ const x=RT_GEN.find(y=>y[0]===g); return `<div class="rtchips"><b class="rtcg">${g}</b>${g==="이야기"?`<button class="rtchip" data-rtall="story"><span>11</span>이야기를 읽는 열한 가지 도구</button>`:x[3].map(k=>{ const t=RT_ALL.find(y=>y.k===k); return `<button class="rtchip" data-rtopen="${t.k}"><span>${esc(t.s)}</span>${esc(t.n)}</button>`; }).join("")}</div>`; }).join("")}
    <details class="mdet rtgall"${S.rtGenAll?" open":""}><summary>성경의 장르 일곱 가지</summary><p class="lead">장르에 따라 손에 드는 도구가 다릅니다. 한 책 안에서도 섞입니다. 이야기 속에 노래가 있고(출 15장, 삼상 2장), 율법 속에 이야기가 있습니다(레 10장).</p><div class="rtgl">${RT_GEN.map(([n,d,bk,ks])=>`<div class="rtg${G.gs.includes(n)?" on":""}"><b>${n}</b><p>${esc(d)}</p><small>${esc(bk)}</small><div class="rtgt">${n==="이야기"?`<span>이야기를 읽는 열한 가지 도구</span>`:ks.map(k=>{ const t=RT_ALL.find(x=>x.k===k); return `<span>${esc(t.s)} ${esc(t.n)}</span>`; }).join("")}</div></div>`).join("")}</div></details></div>`;
  h+=`<h3 class="rth">앱이 찾아 주는 것 <small>원문 자료(BHSA)로 되풀이·말하는 이·장면·흐름·인물을 모아 줍니다</small></h3><div class="rgrid rmini">${R_FLOWT.filter(x=>x[0]!=="theory").map(x=>rTile([x[0],x[1],({"tool:반복":"자주 나온 낱말","tool:화자":"누가 말하나","tool:장면":"때·곳의 단서","tool:전환":"서술 흐름의 변화","tool:인물":"등장인물"})[x[0]]||x[2],x[3]])).join("")}</div>`;
  h+=`<h3 class="rth">읽는 도구 22가지 <small>돋보기 — 오늘 본문 안을 가까이 봅니다</small></h3>
    <div class="seg sseg rtside">${[["story","이야기를 읽는 11가지"],["talk","대화를 읽는 11가지"]].map(([k,n])=>`<button aria-checked="${side===k}" data-rtside="${k}">${n}</button>`).join("")}</div>
    <p class="lead rsub">${side==="story"?"서술 도구입니다. 성경 저자가 들려주는 이야기에서 씁니다. 하루에 도구가 몇 개 나오든 상관없습니다. <b>도구보다 본문이 먼저입니다.</b>":"담화 도구입니다. 하나님, 선지자, 시인, 사도가 직접 전달하는 말에서 씁니다. 이야기 안에 담긴 노래나 설교, 유언에서도 씁니다. 모세의 설교와 한나의 노래가 그 예입니다."}</p>
    <div class="rtlist">${L.map(t=>rtRow(t,L.every(x=>rec.has(x.k))?new Set():rec)).join("")}</div>
    <div class="rtpair"><b>하는 일이 닮은 짝</b><ul><li><b>같은 것이 거듭 나옵니다</b>: 이야기에서는 ◆ 반복, 노래와 예언에서는 ♪ 후렴. 후렴은 단락 끝마다 돌아오는 반복입니다.</li><li><b>둘을 나란히 놓습니다</b>: 이야기에서는 ⇔ 대조, 노래와 지혜에서는 ∥ 평행. 평행에는 반대 뜻으로 짝을 이루는 줄도 있습니다.</li><li>● 열쇠말, [ ] 틀, ▲ 전환, ?! 아이러니는 이야기와 말 모두에서 씁니다.</li></ul></div>`;
  h+=`<h3 class="rth">멀리 보기 <small>망원경 — 오늘 본문에서 성경 전체로</small></h3><details class="mdet rtfar"${S.rtFar?" open":""}><summary>'성경 전체로'의 다섯 갈래</summary><p class="lead">오늘 본문에서 성경 전체로 나가는 길을 보여 줍니다. 도구와는 다릅니다.</p><div class="rtgl">${RT_FAR.map(([n,d,e])=>`<div class="rtg"><b>${n}</b><p>${esc(d)}</p><small>보기: ${esc(e)}</small></div>`).join("")}</div>
    <div class="rtlens"><div><b>도구: 돋보기</b><p>오늘 본문 안을 가까이 봅니다. 읽기 전에 받아 들고, 읽으면서 씁니다. 찾는 사람은 나입니다.</p></div><div><b>다섯 갈래: 망원경</b><p>오늘 본문에서 성경 전체를 멀리 봅니다. 다 읽은 뒤 눈여겨볼 것 다음에 놓입니다. 이 책이 길을 알려 줍니다.</p></div></div><p class="lead">가까이 보고, 멀리 봅니다. 오늘 한 장이 성경 전체의 어디에 서 있는지 보입니다.</p></details>`;
  h+=`<div class="rgrid g2" style="margin-top:12px">${rTile(R_FLOWT.find(x=>x[0]==="theory"))}</div>`;
  return h; }
/* 앱으로 찾기 → 검색 화면(같은 엔진). 카드로 담기는 식은 카드로, 아니면 검색식 칸으로 */
function rtRun(text,label){ const S=view.st; S.wide=false; const C=qcFromText(text);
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
    if(a.q) rtRun(a.q,`${t.s} ${t.n} — ${a.t}`); }); }
