# Object.entries(s.recall).sort callback

[Module](README.md) · [Source at line 17](../../../src/renderer/study-studio.js#L17)

Callback supplied to Object.entries(s.recall).sort inside draw.

**Inputs** <code>a</code>, <code>b</code>

**Enclosing function** <code>draw</code>

**Calls** <code>a[1].due.localeCompare</code>

**Return expressions** <code>a[1].due.localeCompare(b[1].due)</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
(a,b)=>a[1].due.localeCompare(b[1].due)
~~~
