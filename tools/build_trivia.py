"""data/trivia.json を点検し、docs/trivia/trivia.md を作る。"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEVELS = {"supported": "裏付けあり", "hypothesis": "有力な説", "unknown": "未解明"}
GROUPS = {"A": "すぐ使える", "B": "AIの不思議", "C": "人とAI"}
MAX_TEXT, MAX_WHY = 70, 70

data = json.loads((ROOT / "data/trivia.json").read_text())
items = data["items"]
sources = (ROOT / "docs/sources/README.md").read_text()
errors = []
if len({i["id"] for i in items}) != len(items):
    errors.append("IDが重複")
for i in items:
    row = re.search(rf"^\| {i['id']}( ★)? \|.*$", sources, re.M)
    if not row or i["source"]["url"] not in row[0] or bool(row[1]) != i["star"]:
        errors.append(f"{i['id']}: 資料集と不一致")
    for key, limit in (("text", MAX_TEXT), ("why", MAX_WHY)):
        if not 0 < len(i[key]) <= limit:
            errors.append(f"{i['id']}: {key}が{len(i[key])}字")
    if not all(i["source"].get(k) for k in ("title", "authors", "year")):
        errors.append(f"{i['id']}: 論文の情報が不足")
    if i["whyLevel"] not in LEVELS:
        errors.append(f"{i['id']}: whyLevelが不正")
if errors:
    raise SystemExit("\n".join(errors))

out = [
    f"# AIトリビア集（{len(items)}件）", "",
    "このファイルは `tools/build_trivia.py` が `data/trivia.json` から作る。直接編集しない。", "",
    "「なぜ」の確かさ：**裏付けあり**＝論文の実験や分析が支持／**有力な説**＝著者の推測を含む／**未解明**＝理由は不明", "",
]
for g, name in GROUPS.items():
    out += [f"## {name}", ""]
    for i in (x for x in items if x["id"][0] == g):
        out += [f"### {i['id']} {i['title']}{' ★' if i['star'] else ''}", f"> {i['text']}", "",
                f"- **なぜ（{LEVELS[i['whyLevel']]}）**：{i['why']}"]
        out += [f"- 使いどころ：{i['tip']}"] if i["tip"] else []
        out += [f"- 補足：{i['note']}"] if i["note"] else []
        s = i["source"]
        out += [f"- 出典：[{s['title']}]({s['url']})（{s['authors']}, {s['year']}）", ""]
dest = ROOT / "docs/trivia/trivia.md"
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_text("\n".join(out).rstrip() + "\n")
print(f"OK: {len(items)}件")
