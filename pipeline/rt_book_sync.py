#!/usr/bin/env python3
"""읽는 도구 한 벌(CBSR 가이드북 책머리)을 앱 안에 굳혀 둔다.

CBSR 빌드가 내는 공개 파일 tools.json을 받아 app/rt_book.js(const RT_BOOK=…)로 쓴다.
앱은 이 파일을 먼저 쓰고, 열 때 CBSR 주소의 tools.json이 더 새것(updated)이면 그것으로 바꾼다.
인터넷이 없어도 도구가 보이게 하려는 것이다.

쓰기: python3 pipeline/rt_book_sync.py [tools.json 경로 또는 주소]
"""
import json, sys, urllib.request, pathlib

URL = "https://aqedah.github.io/CBSR/tools.json"
src = sys.argv[1] if len(sys.argv) > 1 else URL
if src.startswith("http"):
    with urllib.request.urlopen(src, timeout=30) as r:
        T = json.loads(r.read().decode("utf-8"))
else:
    T = json.loads(pathlib.Path(src).read_text(encoding="utf-8"))

need = ["updated", "storyLead", "talkLead", "tools", "genres", "irony", "example"]
miss = [k for k in need if k not in T]
if miss:
    sys.exit("tools.json에 없는 칸: " + ", ".join(miss))
keep = {k: T[k] for k in need}
out = pathlib.Path(__file__).resolve().parent.parent / "app" / "rt_book.js"
out.write_text(
    "/* 읽는 도구 한 벌 — CBSR 가이드북 책머리(" + URL + ")를 굳혀 둔 것. "
    "손으로 고치지 말고 pipeline/rt_book_sync.py로 다시 만드세요. */\n"
    "const RT_BOOK=" + json.dumps(keep, ensure_ascii=False, separators=(",", ":")) + ";\n",
    encoding="utf-8")
st = sum(t["side"] == "story" for t in T["tools"])
print(f"{out}: 도구 {len(T['tools'])}가지(이야기 {st} · 대화 {len(T['tools']) - st}), 장르 {len(T['genres'])}, updated {T['updated']}")
