"""Refresh shelf/finds.json: new builds made with the newest AI models, with each repo's licence. No AI needed.
Run: python3 scripts/finds.py [private.json]   (the look-only builds go to private.json, never into this repo)
Reads public lists (CC0), keeps links and titles only. Nothing is copied; "ok" means the repo's own licence allows copying."""
import json, pathlib, re, subprocess, sys, tempfile, datetime
from concurrent.futures import ThreadPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent
LISTS = [("Opus 5.6", "fengyiqicoder/awesome-opus-5.6", "data/works.json"),
         ("Fable 5.2", "fengyiqicoder/awesome-fable-5.2", "data/works.json"),
         ("Astra 6.3", "cnedwin/awesome-gpt-6-3-astra", "data/usecases.json")]
REPO = re.compile(r"https://github\.com/([\w.-]+/[\w.-]+?)(?:\.git)?(?=[/#?\"\s)]|$)")
tmp = pathlib.Path(tempfile.mkdtemp())

def git(*a, cwd=None):
    try:
        p = subprocess.run(["git", *a], cwd=cwd, capture_output=True, timeout=60, env={"GIT_TERMINAL_PROMPT": "0", "PATH": "/usr/bin:/bin", **__import__("os").environ})
        return p.stdout.decode("utf-8", "ignore") if p.returncode == 0 else None
    except subprocess.TimeoutExpired:
        return None

def clone(repo, *extra):
    d = tmp / repo.replace("/", "__")
    return d if git("clone", "-q", "--depth", "1", "--filter=blob:none", "--no-checkout", *extra, f"https://github.com/{repo}", str(d)) is not None else None

def licence(repo):
    d = clone(repo)
    if not d: return "not reachable"
    names = [n for n in (git("ls-tree", "--name-only", "HEAD", cwd=d) or "").split("\n") if re.match(r"(?i)(licen[sc]e|copying|unlicense)", n)]
    if not names: return "none"
    t = " ".join(" ".join((git("show", f"HEAD:{n}", cwd=d) or "") for n in names).split())
    if re.search(r"(?i)non-?commercial|all rights reserved\.? (no|you may not)|commons clause", t): return "restricted"
    if "GNU AFFERO" in t or "GNU GENERAL PUBLIC" in t or "GNU LESSER" in t: return "GPL family"
    if "Permission is hereby granted, free of charge" in t: return "MIT"
    if "Apache License" in t: return "Apache-2.0"
    if "Redistribution and use in source and binary forms" in t: return "BSD"
    if "Permission to use, copy, modify, and/or distribute" in t: return "ISC"
    if "CC0 1.0" in t: return "CC0-1.0"
    if "free and unencumbered software" in t: return "Unlicense"
    return "other"

items, seen = [], set()
for model, repo, path in LISTS:
    d = clone(repo)
    raw = d and git("show", f"HEAD:{path}", cwd=d)
    if not raw: print("could not read", repo); continue
    data = json.loads(raw)
    for w in data if isinstance(data, list) else next(v for v in data.values() if isinstance(v, list)):
        text = json.dumps([w.get("url"), w.get("demo_url"), w.get("extra_links")])
        m = REPO.search(text)
        url = w.get("demo_url") or w.get("url") or ""
        if not url.startswith("https://") or re.search(r"//(x|twitter|youtube|www\.youtube|youtu|reddit|www\.reddit)\.(com|be)", url) or url in seen: continue
        if re.search(r"(openai|anthropic|claude)\.(com|ai)", url): continue
        seen.add(url)
        items.append({"model": model, "title": w.get("title", "")[:90], "by": w.get("author") or "", "url": url,
                      "repo": m.group(1) if m else "", "likes": w.get("likes") or w.get("stars") or 0, "added": w.get("added", ""), "list": repo})
repos = sorted({i["repo"] for i in items if i["repo"]})
with ThreadPoolExecutor(8) as ex: lic = dict(zip(repos, ex.map(licence, repos)))
OK = {"MIT", "Apache-2.0", "BSD", "ISC", "CC0-1.0", "Unlicense"}
for i in items:
    i["license"] = lic.get(i["repo"], "no code shared")
    i["ok"] = i["license"] in OK
items.sort(key=lambda i: (not i["ok"], -(i["likes"] or 0)))
for i in items:  # these become links, so only web addresses
    for k in ("url", "repo"):
        if i.get(k) and not str(i[k]).startswith(("https://", "http://")): i[k] = ""
(ROOT / "shelf/finds.json").write_text(json.dumps({"updated": str(datetime.date.today()), "items": [i for i in items if i["ok"]]}, indent=0, ensure_ascii=False))
if len(sys.argv) > 1: pathlib.Path(sys.argv[1]).write_text(json.dumps([i for i in items if not i["ok"]], ensure_ascii=False))
from collections import Counter
print(len(items), "builds,", sum(i["ok"] for i in items), "with code we may copy;", dict(Counter(i["model"] for i in items if i["ok"])))
