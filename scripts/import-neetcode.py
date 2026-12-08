"""Import the MIT-licensed NeetCode 150 articles from a local neetcode-gh/leetcode checkout."""
from pathlib import Path
import sys,json,re,subprocess,shutil
from neetcode_extras import extras
repo=Path(sys.argv[1])
items=[x for x in json.loads((repo/'.problemSiteData.json').read_text('utf8')) if x.get('neetcode150')]
aliases="""contains-duplicate duplicate-integer
valid-anagram is-anagram
two-sum two-integer-sum
group-anagrams anagram-groups
top-k-frequent-elements top-k-elements-in-list
product-of-array-except-self products-of-array-discluding-self
encode-and-decode-strings string-encode-and-decode
valid-palindrome is-palindrome
two-sum-ii-input-array-is-sorted two-integer-sum-ii
3sum three-integer-sum
container-with-most-water max-water-container
best-time-to-buy-and-sell-stock buy-and-sell-crypto
longest-substring-without-repeating-characters longest-substring-without-duplicates
longest-repeating-character-replacement longest-repeating-substring-with-replacement
permutation-in-string permutation-string
minimum-window-substring minimum-window-with-characters
valid-parentheses validate-parentheses
min-stack minimum-stack
search-a-2d-matrix search-2d-matrix
koko-eating-bananas eating-bananas
search-in-rotated-sorted-array find-target-in-rotated-sorted-array
reverse-linked-list reverse-a-linked-list
merge-two-sorted-lists merge-two-sorted-linked-lists
reorder-list reorder-linked-list
remove-nth-node-from-end-of-list remove-node-from-end-of-linked-list
copy-list-with-random-pointer copy-linked-list-with-random-pointer
linked-list-cycle linked-list-cycle-detection
find-the-duplicate-number find-duplicate-integer
merge-k-sorted-lists merge-k-sorted-linked-lists
invert-binary-tree invert-a-binary-tree
maximum-depth-of-binary-tree depth-of-binary-tree
diameter-of-binary-tree binary-tree-diameter
same-tree same-binary-tree
subtree-of-another-tree subtree-of-a-binary-tree
lowest-common-ancestor-of-a-binary-search-tree lowest-common-ancestor-in-binary-search-tree
binary-tree-level-order-traversal level-order-traversal-of-binary-tree
validate-binary-search-tree valid-binary-search-tree
kth-smallest-element-in-a-bst kth-smallest-integer-in-bst
construct-binary-tree-from-preorder-and-inorder-traversal binary-tree-from-preorder-and-inorder-traversal
implement-trie-prefix-tree implement-prefix-tree
design-add-and-search-words-data-structure design-word-search-data-structure
word-search-ii search-for-word-ii
kth-largest-element-in-a-stream kth-largest-integer-in-a-stream
task-scheduler task-scheduling
design-twitter design-twitter-feed
find-median-from-data-stream find-median-in-a-data-stream
combination-sum combination-target-sum
combination-sum-ii combination-target-sum-ii
word-search search-for-word
letter-combinations-of-a-phone-number combinations-of-a-phone-number
number-of-islands count-number-of-islands
rotting-oranges rotting-fruit
walls-and-gates islands-and-treasure
number-of-connected-components-in-an-undirected-graph count-connected-components
graph-valid-tree valid-tree
reconstruct-itinerary reconstruct-flight-path
min-cost-to-connect-all-points min-cost-to-connect-points
alien-dictionary foreign-dictionary
cheapest-flights-within-k-stops cheapest-flight-path
unique-paths count-paths
best-time-to-buy-and-sell-stock-with-cooldown buy-and-sell-crypto-with-cooldown
longest-increasing-path-in-a-matrix longest-increasing-path-in-matrix
distinct-subsequences count-subsequences
merge-triplets-to-form-target-triplet merge-triplets-to-form-target
insert-interval insert-new-interval
meeting-rooms meeting-schedule
meeting-rooms-ii meeting-schedule-ii
minimum-interval-to-include-each-query minimum-interval-including-query
rotate-image rotate-matrix
set-matrix-zeroes set-zeroes-in-matrix
happy-number non-cyclical-number
powx-n pow-x-n
detect-squares count-squares
number-of-1-bits number-of-one-bits"""
aliases=dict(l.split() for l in aliases.splitlines())
commit=subprocess.check_output(['git','-C',str(repo),'rev-parse','HEAD'],text=True).strip()
out=Path('public/neetcode');out.mkdir(exist_ok=True)
index=[]
for item in items:
 slug=item['link'].strip('/');article=aliases.get(slug,slug);file='articles/'+article+'.md'
 md=(repo/file).read_text('utf8')
 matches=list(re.finditer(r'^##\s+\d+[.)]\s+(.+)$',md,re.M))
 methods=[]
 for i,m in enumerate(matches):
  section=md[m.end():matches[i+1].start() if i+1<len(matches) else len(md)].split('## Common Pitfalls')[0]
  def code(lang):
   x=re.search(r'^```'+lang+r'\s*\n(.*?)\n```',section,re.S|re.M);return x[1].strip() if x else ''
  j,c=code('java'),code('cpp')
  if not(j and c):continue
  why=section.split('::tabs-start')[0].split('```')[0].strip()
  cost=re.search(r'^### Time[^\n]*\n(.*?)(?=\n---|\n## |\Z)',section,re.S|re.M)
  explanation=(why+'\n\n'+(cost[0] if cost else '')).strip()
  explanation=re.sub(r'<br\s*/?>|[#]{3} |[`$]', '', explanation).replace('**','').replace('\\log','log').replace('\\cdot','·').replace('\\times','×')
  methods.append(dict(name=m[1].strip(),java=j,cpp=c,explanation=explanation))
 methods=extras(slug)+methods
 methods.sort(key=lambda m: 0 if "brute" in m["name"].lower() else 1)
 assert methods,slug
 ref=dict(methods=methods,source='https://github.com/neetcode-gh/leetcode/blob/'+commit+'/'+file,credit='NeetCode contributors · MIT · reformatted')
 (out/(slug+'.json')).write_text(json.dumps(ref,ensure_ascii=False),'utf8')
 index.append(dict(title=item['problem'],category=item['pattern'],difficulty=item['difficulty'],slug=slug,approaches=len(methods)))
assert len(set(i['slug'] for i in index))==len(index)==150
Path('src/data/neetcode-index.json').write_text(json.dumps(index,indent=2),'utf8')
shutil.copy(repo/'LICENSE',out/'LICENSE.txt')
print('Approaches:',sum(i['approaches'] for i in index),'Under three:',[(i['title'],i['approaches']) for i in index if i['approaches']<3])
