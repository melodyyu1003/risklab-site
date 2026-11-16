#!/usr/bin/env python3
"""Compile editable wiki markdown pages to static RiskLab website data. Python stdlib only."""
from pathlib import Path
import json,re,sys
ROOT=Path(__file__).resolve().parents[1]
PAGES=ROOT/'wiki'/'concepts'
TARGET=ROOT/'data'/'articles.js'
REQUIRED=['slug','title','category','level','minutes','summary','icon','accent','takeaway','questions','sources','related']
def parse_page(p):
    text=p.read_text(encoding='utf-8')
    if not text.startswith('---\n') or '\n---\n' not in text[4:]:
        raise ValueError(f'{p.name}: missing --- metadata markers')
    _,front,body=text.split('---',2)
    metadata={}
    for line in front.strip().splitlines():
        if not line.strip():continue
        if ': ' not in line:raise ValueError(f'{p.name}: invalid metadata line {line}')
        key,value=line.split(': ',1)
        metadata[key]=json.loads(value)
    missing=set(REQUIRED)-metadata.keys()
    if missing:raise ValueError(f'{p.name}: missing {sorted(missing)}')
    if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',metadata['slug']):raise ValueError(f'{p.name}: invalid slug')
    if metadata['slug']!=p.stem:raise ValueError(f'{p.name}: filename != slug')
    if metadata['level'] not in ('入門','進階') or metadata['accent'] not in ('mint','blue','amber','purple'):raise ValueError(f'{p.name}: invalid level/accent')
    if not isinstance(metadata['minutes'],int) or metadata['minutes']<1:raise ValueError(f'{p.name}: invalid minutes')
    if len(metadata['questions'])!=2 or not metadata['sources']:raise ValueError(f'{p.name}: requires 2 questions and at least 1 source')
    for source in metadata['sources']:
        if not source.get('url','').startswith('https://') or not source.get('label'):raise ValueError(f'{p.name}: invalid source')
    sections=[]; current=None; paragraphs=[]
    def flush():
        nonlocal current,paragraphs
        if current:
            if paragraphs:current['paragraphs']=paragraphs
            if not current.get('paragraphs') and not current.get('bullets'):raise ValueError(f'{p.name}: empty section')
            sections.append(current)
        current=None;paragraphs=[]
    for line in body.strip().splitlines():
        if line.startswith('## '):
            flush();current={'heading':line[3:].strip()}
        elif not line.strip():continue
        elif line.startswith('- '):
            if current is None:raise ValueError(f'{p.name}: content outside section')
            current.setdefault('bullets',[]).append(line[2:].strip())
        else:
            if current is None:raise ValueError(f'{p.name}: content outside section')
            paragraphs.append(line.strip())
    flush()
    if len(sections)<3:raise ValueError(f'{p.name}: need at least 3 sections')
    metadata['sections']=sections
    return metadata

def main():
    articles=[parse_page(p) for p in sorted(PAGES.glob('*.md'))]
    if not articles:raise ValueError('no wiki pages')
    ids=[a['slug'] for a in articles]
    if len(ids)!=len(set(ids)):raise ValueError('duplicate slugs')
    for article in articles:
        for rel in article['related']:
            if rel not in ids or rel==article['slug']:raise ValueError(f"{article['slug']}: invalid related slug {rel}")
    # No destructive write until all pages validate.
    payload='/* AUTO-GENERATED from wiki/concepts/*.md — do not edit directly. Run python scripts/build.py */\nwindow.RISK_ARTICLES = '+json.dumps(articles,ensure_ascii=False,indent=2)+';\n'
    TARGET.parent.mkdir(parents=True,exist_ok=True)
    TARGET.write_text(payload,encoding='utf-8')
    print(f'OK: generated {len(articles)} articles in {TARGET.relative_to(ROOT)}')
if __name__=='__main__':
    try:main()
    except (ValueError,KeyError,json.JSONDecodeError) as exc:
        print('VALIDATION FAILED:',exc,file=sys.stderr);sys.exit(1)
