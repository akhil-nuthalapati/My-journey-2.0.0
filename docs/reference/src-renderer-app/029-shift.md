# shift

[Module](README.md) · [Source at line 113](../../../src/renderer/app.js#L113)

Offset a local calendar date by a number of days without treating it as a UTC midnight.

**Inputs** <code>d</code>, <code>n</code>

**Calls** <code>t.setDate</code>, <code>t.getDate</code>, <code>dateKey</code>

**Return expressions** <code>dateKey(t)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function shift(d, n) {
  const t = new Date(d + "T12:00:00");
  t.setDate(t.getDate() + n);
  return dateKey(t);
}
~~~
