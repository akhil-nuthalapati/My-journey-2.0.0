# state.tasks .filter callback

[Module](README.md) · [Source at line 272](../../../src/renderer/app.js#L272)

Callback supplied to state.tasks
      .filter inside minutes.

**Inputs** <code>t</code>

**Enclosing function** <code>minutes</code>

**Return expressions** <code>t.done &amp;&amp; t.date === d</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.done && t.date === d
~~~
