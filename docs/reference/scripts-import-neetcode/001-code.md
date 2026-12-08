# code

[Module](README.md) · [Source at line 92](../../../scripts/import-neetcode.py#L92)

Build helper in <code>import-neetcode.py</code>.

**Inputs** <code>lang</code>

**Calls** <code>re.search</code>, <code>x[1].strip</code>

**Return expressions** <code>x[1].strip() if x else ''</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~python
def code(lang):
   x=re.search(r'^```'+lang+r'\s*\n(.*?)\n```',section,re.S|re.M);return x[1].strip() if x else ''
~~~
