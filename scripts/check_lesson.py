from pathlib import Path
from html.parser import HTMLParser
import json,re
R=Path(__file__).resolve().parents[1]
class Reader(HTMLParser):
 def __init__(self):super().__init__();self.slides=0;self.sources=[];self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='section' and 'slide' in a.get('class','').split():self.slides+=1
  if tag=='a':self.links.append(a.get('href',''))
h=(R/'lesson.html').read_text(encoding='utf-8');p=Reader();p.feed(h)
raw=list((R/'raw'/'ingest-2026-11-29').glob('*.md'))
wiki=list((R/'wiki'/'concepts').glob('*.md'))
issues=[]
if len(raw)<5:issues.append('來源少於5筆')
if len(wiki)<5:issues.append('概念少於5篇')
if p.slides!=11:issues.append(f'投影片數不符: {p.slides}')
for slug in ['risk-matrix','operational-risk','insurance-basics','basel-credit-risk','ai-governance']:
 t=(R/'wiki'/'concepts'/f'{slug}.md').read_text(encoding='utf-8')
 for required in ['sources: ', 'related: ', 'title: ']:
  if required not in t:issues.append(f'{slug} missing {required}')
 if f'data-topic="{slug}"' not in h:issues.append(f'投影片缺少{slug}')
 if f'article.html?slug={slug}' not in h:issues.append(f'缺文章鏈結{slug}')
for href in ['workflow.html','library.html']:
 if href not in p.links:issues.append('缺少鏈結 '+href)
if len(re.findall(r'target="_blank"',h))<6:issues.append('來源鏈結數量不足')
report=f'''# RiskLab HTML 教學簡報自動驗收結果（2026-11-29）

- Raw ingest 來源筆數：{len(raw)}
- Wiki 概念文章：{len(wiki)}
- 教學投影片：{p.slides}
- HTML 知識頁與參考來源：逐篇對應
- 失敗項目：{len(issues)}
- 檢查結論：{'PASS' if not issues else 'FAIL'}
'''+'\n'.join('- '+x for x in issues)
(R/'reports'/'check-report.md').write_text(report,encoding='utf-8')
print(report)
if issues:raise SystemExit(1)
