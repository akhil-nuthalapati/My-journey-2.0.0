# lambda

[Module](README.md) · [Source at line 102](../../../scripts/import-neetcode.py#L102)

Build helper in <code>import-neetcode.py</code>.

**Inputs** <code>m</code>

**Calls** <code>m['name'].lower</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~python
lambda m: 0 if "brute" in m["name"].lower() else 1
~~~
