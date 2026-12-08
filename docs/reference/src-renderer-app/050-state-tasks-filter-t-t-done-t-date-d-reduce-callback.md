# state.tasks .filter((t) => t.done && t.date === d) .reduce callback

[Module](README.md) · [Source at line 273](../../../src/renderer/app.js#L273)

Callback supplied to state.tasks
      .filter((t) => t.done && t.date === d)
      .red… inside minutes.

**Inputs** <code>n</code>, <code>t</code>

**Enclosing function** <code>minutes</code>

**Return expressions** <code>n + t.min</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(n, t) => n + t.min
~~~
