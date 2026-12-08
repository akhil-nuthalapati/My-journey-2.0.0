# months .map callback

[Module](README.md) · [Source at line 239](../../../src/renderer/app.js#L239)

Callback supplied to months
          .map inside roadmap.

**Inputs** <code>_</code>, <code>i</code>

**Enclosing function** <code>roadmap</code>

**Calls** <code>button</code>

**Return expressions** <code>button("M" + (i + 1), "month", i, i === month ? "chosen" : "")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(_, i) =>
            button("M" + (i + 1), "month", i, i === month ? "chosen" : "")
~~~
