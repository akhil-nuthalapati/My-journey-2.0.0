# fetch

[Module](README.md) · [Source at line 5](../../../scripts/build-editorials.py#L5)

Build helper in <code>build-editorials.py</code>.

**Inputs** <code>url</code>

**Calls** <code>range</code>, <code>urllib.request.urlopen(url, timeout=35).read().decode</code>, <code>time.sleep</code>, <code>urllib.request.urlopen(url, timeout=35).read</code>, <code>urllib.request.urlopen</code>

**Return expressions** <code>urllib.request.urlopen(url, timeout=35).read().decode()</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~python
def fetch(url):
 for attempt in range(4):
  try:return urllib.request.urlopen(url,timeout=35).read().decode()
  except Exception:
   if attempt==3:raise
   time.sleep(1+attempt)
~~~
