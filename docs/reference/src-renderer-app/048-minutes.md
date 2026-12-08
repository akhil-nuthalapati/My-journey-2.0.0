# minutes

[Module](README.md) · [Source at line 270](../../../src/renderer/app.js#L270)

Produces <code>state.tasks .filter((t) =&gt; t.done &amp;&amp; t.date === d) .reduce((n, t) =&gt; n + t.min, 0)</code> inside progress.

**Inputs** <code>d</code>

**Enclosing function** <code>progress</code>

**Calls** <code>state.tasks</code>

**Return expressions** <code>state.tasks .filter((t) =&gt; t.done &amp;&amp; t.date === d) .reduce((n, t) =&gt; n + t.min, 0)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(d) =>
    state.tasks
      .filter((t) => t.done && t.date === d)
      .reduce((n, t) => n + t.min, 0)
~~~
