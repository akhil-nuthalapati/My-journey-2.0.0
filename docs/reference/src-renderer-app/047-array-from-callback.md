# Array.from callback

[Module](README.md) · [Source at line 269](../../../src/renderer/app.js#L269)

Callback supplied to Array.from inside progress.

**Inputs** <code>_</code>, <code>i</code>

**Enclosing function** <code>progress</code>

**Calls** <code>shift</code>

**Return expressions** <code>shift(day, i - 6)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(_, i) => shift(day, i - 6)
~~~
