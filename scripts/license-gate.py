"""Licence gate: every copied library, and every package bundled inside it, needs a clear permissive note. Prints what fails; exit 1 if any."""
import json, pathlib, re, sys
r = pathlib.Path(__file__).resolve().parent.parent
OK = r"(MIT|ISC|BSD(-[23]-Clause)?|Apache-2\.0|0BSD|Zlib|Unlicense|CC0-1\.0)"
good = lambda lic: any(re.fullmatch(OK, x.strip()) for x in [y for y in str(lic).strip("()").split(" OR ")]) or all(re.fullmatch(OK, x) for x in str(lic).strip("()").split(" AND "))
bad = []
items = json.loads((r / "shelf/registry.json").read_text())["items"]
for i in items:
    if i["host"] != "vendored": continue
    d = r / "vendor" / i["id"]
    if not good(i.get("license")): bad.append((i["id"], f"own licence: {i.get('license')}"))
    if not (d / "LICENSE").exists(): bad.append((i["id"], "no licence file"))
    t = d / "THIRD_PARTY.txt"
    if t.exists():
        for name, lic in re.findall(r"^==== (\S+ \S+) \((.*)\) ====$", t.read_text(errors="ignore"), re.M):
            if not good(lic): bad.append((i["id"], f"bundles {name}: {lic}"))
declared = [i["id"] for i in items if i["host"] == "vendored" and "ships no licence file" in (r / "vendor" / i["id"] / "LICENSE").read_text(errors="ignore")]
if __name__ == "__main__":
    print("\n".join(f"{a}: {b}" for a, b in bad) or "all clear")
    print(len(declared), "rest on the package's declared licence only:", " ".join(declared))
    sys.exit(1 if bad else 0)
