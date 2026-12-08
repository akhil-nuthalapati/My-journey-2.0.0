# problems.filter callback

[Module](README.md) · [Source at line 15](../../../src/renderer/neetcode.js#L15)

Callback supplied to problems.filter inside categories.filter(c=>!category||category===c).map callback.

**Inputs** <code>p</code>

**Enclosing function** <code>categories.filter(c=&gt;!category&#124;&#124;category===c).map callback</code>

**Return expressions** <code>p.category===c</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
p=>p.category===c
~~~
