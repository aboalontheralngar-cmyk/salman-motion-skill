"""Fail-closed ZIP builder for reviewed V21 files."""
import argparse, hashlib, json, re, zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
def build(edition, out):
    manifest = json.loads((ROOT / "international/manifest.json").read_text(encoding="utf-8"))
    entries = manifest[edition]
    if not entries:
        raise ValueError("No reviewed files approved; release blocked")
    payload = {}
    for entry in entries:
        src = (ROOT / entry["source"]).resolve()
        if not src.is_relative_to(ROOT) or not src.is_file():
            raise ValueError("Invalid source")
        dest = entry["destination"]
        p = PurePosixPath(dest)
        if p.is_absolute() or ".." in p.parts or "\\" in dest or dest in payload:
            raise ValueError("Invalid or duplicate destination")
        data = src.read_bytes()
        if hashlib.sha256(data).hexdigest() != entry["sha256"]:
            raise ValueError("Review hash mismatch: " + dest)
        if not entry.get("rights_reviewed") or not entry.get("privacy_reviewed"):
            raise ValueError("Missing review: " + dest)
        payload[dest] = data
    skill = payload["SKILL.md"].decode("utf-8")
    front = skill.split("---", 2)
    if len(front) != 3 or front[0].strip():
        raise ValueError("Missing frontmatter")
    name = re.search(r"(?m)^name: ([a-z0-9-]+)$", front[1])
    if not name or len(name[1]) > 64 or "--" in name[1] or name[1].startswith("-") or name[1].endswith("-"):
        raise ValueError("Invalid skill name")
    if len(payload) > 1000 or sum(map(len,payload.values())) > 50_000_000:
        raise ValueError("Package exceeds conservative limits")
    out.mkdir(parents=True, exist_ok=True)
    target = out / (name[1] + ".zip")
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
        for dest, data in sorted(payload.items()):
            z.writestr(dest, data)
    with zipfile.ZipFile(target) as z:
        if z.testzip() is not None:
            raise ValueError("ZIP integrity failure")
    return target

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--edition", choices=["free","pro"], required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    print(build(args.edition, args.out))
