"""Rebuild CREDITS.md from shelf/registry.json."""
import json, pathlib
r = pathlib.Path(__file__).resolve().parent.parent
items = json.loads((r / "shelf/registry.json").read_text())["items"]
(r / "CREDITS.md").write_text("# Credits\n\nThe Shelf runs other people's work. Thank you to every author below. Licence texts are in each `vendor/` folder.\n\n| Library | By | Licence | Source |\n|---|---|---|---|\n" + "".join(f"| {i['name']} | {i['author']} | {i['license']} | {i.get('source') or i.get('home') or 'npm: ' + i['name']} |\n" for i in items if i["host"] == "vendored") + "\n## Linked, not copied\n\n" + "".join(f"- [{i['name']}]({i.get('home', '')}): {i['license']}\n" for i in items if i["host"] == "link"))
