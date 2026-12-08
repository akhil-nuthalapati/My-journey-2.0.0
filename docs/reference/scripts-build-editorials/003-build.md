# build

[Module](README.md) · [Source at line 16](../../../scripts/build-editorials.py#L16)

Build helper in <code>build-editorials.py</code>.

**Inputs** <code>url</code>

**Calls** <code>folders.get</code>, <code>urllib.parse.quote</code>, <code>fetch</code>, <code>(OUT / (key + '.json')).write_text</code>, <code>url.rstrip('/').split</code>, <code>re.search</code>, <code>re.split</code>, <code>re.sub('&lt;!--.*?--&gt;&#124;^&gt;\\s*&#124;\\*\\*Thinking\\*\\*', '', prose, flags=re.S if False else re.M).strip</code>, <code>methods.append</code>, <code>json.dumps</code>, <code>chunk.partition('\n')[2].split</code>, <code>dict</code> (additional operations appear in the source below).

**Return expressions** <code>key</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~python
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
~~~
