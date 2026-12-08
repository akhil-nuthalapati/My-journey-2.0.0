# monthOf

[Module](README.md) · [Source at line 10](../../../src/renderer/study.js#L10)

Compute the zero-based curriculum month relative to the December 2026 start.

**Inputs** <code>date</code>

**Calls** <code>d.getFullYear</code>, <code>d.getMonth</code>, <code>d.getDate</code>

**Return expressions** <code>(d.getFullYear() - 2026) * 12 + d.getMonth() - 11 - (d.getDate() &lt; 6 ? 1 : 0)</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function monthOf(date) {
  const d = new Date(date + "T12:00:00");
  return (
    (d.getFullYear() - 2026) * 12 +
    d.getMonth() -
    11 -
    (d.getDate() < 6 ? 1 : 0)
  );
}
~~~
