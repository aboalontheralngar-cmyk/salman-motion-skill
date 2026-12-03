"""Build and verify a single explicitly approved Agent Skills package."""
import argparse
import hashlib
import json
import re
import tempfile
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
MAX_BYTES = 50_000_000
MAX_TEXT = 6_000_000
MAX_FILES = 201
ALLOWED = {'.md', '.txt', '.json', '.py', '.js', '.jsx', '.yaml', '.yml', '.csv'}
SECRET = re.compile(r'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|sk-(?:proj-)?[A-Za-z0-9_-]{25,}|AKIA[A-Z0-9]{16}|xox[baprs]-[A-Za-z0-9-]{20,}')
LOCAL = re.compile(r'(?:[A-Z]:[\\/](?:Users|Documents|Desktop)[\\/]|/(?:Users|home)/[A-Za-z0-9_-]+/)')
LINK = re.compile(r'(?<!!)\[[^\]\n]+\]\(([^\s)]+)\)')
NAME = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*')


def safe_path(raw):
    if not isinstance(raw, str) or not raw or '\\' in raw or ':' in raw or any(ord(c)<32 for c in raw):
        raise ValueError('Unsafe path')
    p = PurePosixPath(raw)
    if p.is_absolute() or any(x in ('', '.', '..') or x.startswith('.') or x.rstrip(' .') != x for x in raw.split('/')):
        raise ValueError('Unsafe path: ' + raw)
    if any(re.fullmatch(r'(?i)(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])', x.split('.')[0]) for x in p.parts):
        raise ValueError('Reserved Windows path: ' + raw)
    return p


def metadata(skill):
    lines = skill.splitlines()
    if not lines or lines[0] != '---' or '---' not in lines[1:]:
        raise ValueError('Missing frontmatter')
    end = lines.index('---', 1)
    fields = {}
    for line in lines[1:end]:
        if line.startswith((' ', '\t', '#')) or not line.strip():
            continue
        key, sep, value = line.partition(':')
        if not sep or key in fields:
            raise ValueError('Malformed or duplicate frontmatter field')
        fields[key] = value.strip()
    name = fields.get('name', '')
    desc = fields.get('description', '')
    if not NAME.fullmatch(name) or len(name)>64:
        raise ValueError('Invalid skill name')
    if not desc or desc.startswith(('>', '|', '&', '*', '!')) or len(desc)>1024:
        raise ValueError('Expected nonempty single-line description <=1024 chars')
    if len(fields.get('compatibility',''))>500:
        raise ValueError('Compatibility field too long')
    if len(lines)>500:
        raise ValueError('Main skill exceeds 500-line release policy')
    return name


def validate(payload):
    if 'SKILL.md' not in payload or any(PurePosixPath(p).name.lower()=='skill.md' and p!='SKILL.md' for p in payload):
        raise ValueError('Exactly one root SKILL.md is required')
    if len(payload)>MAX_FILES or sum(map(len,payload.values()))>MAX_BYTES:
        raise ValueError('Package exceeds conservative delivery limits')
    texts = {}
    seen = set()
    for path, data in payload.items():
        p = safe_path(path)
        if path.casefold() in seen or p.suffix.lower() not in ALLOWED:
            raise ValueError('Duplicate or unsupported file: ' + path)
        seen.add(path.casefold())
        content = data.decode('utf-8')
        if '\x00' in content or SECRET.search(content) or LOCAL.search(content):
            raise ValueError('Potential sensitive content: ' + path)
        if p.suffix in {'.py','.js','.jsx'} and len(data)>20_000:
            raise ValueError('Script exceeds review size policy: ' + path)
        texts[path] = content
    if sum(map(len,texts.values()))>MAX_TEXT:
        raise ValueError('Text delivery limit exceeded')
    for path, content in texts.items():
        if not path.endswith('.md'):
            continue
        for target in LINK.findall(content):
            target = target.split('#',1)[0]
            if not target or target.startswith(('https://','http://','mailto:')):
                continue
            resolved = str(PurePosixPath(path).parent / safe_path(target))
            if resolved not in payload:
                raise ValueError('Missing local reference: ' + target)
    return metadata(texts['SKILL.md'])


def build(edition, out, root=ROOT):
    root = root.resolve()
    manifest = json.loads((root/'international/manifest.json').read_text(encoding='utf-8'))
    entries = manifest[edition]
    if not entries:
        raise ValueError('No approved files; release blocked')
    payload = {}
    for entry in entries:
        rel = safe_path(entry['source'])
        src = root.joinpath(*rel.parts)
        if any(p.is_symlink() for p in (src,*src.parents) if p!=root and p.is_relative_to(root)) or not src.is_file() or not src.resolve().is_relative_to(root):
            raise ValueError('Unsafe or missing source')
        dest = str(safe_path(entry['destination']))
        if dest in payload:
            raise ValueError('Duplicate destination')
        data = src.read_bytes()
        if hashlib.sha256(data).hexdigest()!=entry['sha256']:
            raise ValueError('Review hash mismatch: ' + dest)
        if entry.get('rights_reviewed') is not True or entry.get('privacy_reviewed') is not True:
            raise ValueError('Review missing: ' + dest)
        payload[dest] = data
    name = validate(payload)
    if name != 'salman-motion-'+edition:
        raise ValueError('Edition name mismatch')
    out.mkdir(parents=True, exist_ok=True)
    target = out/(name+'.zip')
    if target.exists():
        raise FileExistsError('Refusing to overwrite ' + str(target))
    with tempfile.TemporaryDirectory(dir=out) as tmp:
        candidate = Path(tmp)/target.name
        with zipfile.ZipFile(candidate,'w',zipfile.ZIP_DEFLATED) as z:
            for dest,data in sorted(payload.items()):
                info=zipfile.ZipInfo(dest,(1980,1,1,0,0,0))
                info.compress_type=zipfile.ZIP_DEFLATED
                z.writestr(info,data)
        with zipfile.ZipFile(candidate) as z:
            if z.testzip() is not None or set(z.namelist())!=set(payload) or any(z.read(k)!=v for k,v in payload.items()):
                raise ValueError('Archive verification failed')
        with target.open('xb') as handle:
            handle.write(candidate.read_bytes())
    return target


if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--edition',choices=['free','pro'],required=True)
    parser.add_argument('--out',type=Path,required=True)
    args=parser.parse_args()
    print(build(args.edition,args.out))
