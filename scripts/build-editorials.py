"""Build attributed offline editorials from the Doocs LeetCode collection."""
import concurrent.futures, json, re, time, urllib.parse, urllib.request
from pathlib import Path
OUT=Path("public/solutions")
def fetch(url):
 for attempt in range(4):
  try:return urllib.request.urlopen(url,timeout=35).read().decode()
  except Exception:
   if attempt==3:raise
   time.sleep(1+attempt)
def slug(name):return re.sub(r"[^a-z0-9]+","-",name.lower().replace("'","")).strip("-")
commit=json.loads(fetch("https://api.github.com/repos/doocs/leetcode/commits/main"))["sha"]
tree=json.loads(fetch("https://api.github.com/repos/doocs/leetcode/git/trees/"+commit+"?recursive=1"))
folders={slug(m[1]):t['path'] for t in tree['tree'] if (m:=re.fullmatch(r'solution/[^/]+/\d+\.(.+)',t['path'])) and t['type']=='tree'}
urls=[u for u in json.loads(Path("src/data/difficulty-map.json").read_text()) if 'leetcode.com/problems/' in u]
def build(url):
 key=url.rstrip('/').split('/')[-1];folder=folders.get(key)
 if not folder:return key
 link=urllib.parse.quote(folder+"/README_EN.md")
 md=fetch("https://raw.githubusercontent.com/doocs/leetcode/"+commit+"/"+link)
 if not re.search(r'https://leetcode\.(?:com|cn)/problems/'+re.escape(key)+r'[/)]',md):return key
 methods=[]
 for chunk in re.split(r'^### (?:Solution|Approach) \d+[：:]?\s*',md,flags=re.M)[1:]:
  java=re.search(r'```java\s*\n(.*?)\n```',chunk,re.S);cpp=re.search(r'```(?:cpp|c\+\+)\s*\n(.*?)\n```',chunk,re.S)
  if not(java and cpp):continue
  prose=chunk.partition('\n')[2].split('####')[0]
  prose=re.sub(r'<!--.*?-->|^>\s*|\*\*Thinking\*\*','',prose,flags=re.S if False else re.M).strip()
  methods.append(dict(name=chunk.split('\n')[0].strip() or 'Reference approach',explanation=prose,java=java[1],cpp=cpp[1]))
 if not methods:return key
 (OUT/(key+'.json')).write_text(json.dumps(dict(methods=methods,source='https://github.com/doocs/leetcode/blob/'+commit+'/'+link),ensure_ascii=False),'utf8')
with concurrent.futures.ThreadPoolExecutor(16) as pool:print("Missing:",[k for k in pool.map(build,urls) if k])
(OUT/'LICENSE.txt').write_text(fetch('https://raw.githubusercontent.com/doocs/leetcode/'+commit+'/LICENSE'),'utf8')
