# state.tasks.filter callback

[Module](README.md) · [Source at line 325](../../../src/renderer/app.js#L325)

Callback supplied to state.tasks.filter inside [...new Set(state.tasks.map((t) => t.track))]
          .map callback.

**Inputs** <code>t</code>

**Enclosing function** <code>[...new Set(state.tasks.map((t) =&gt; t.track))]
          .map callback</code>

**Return expressions** <code>t.track === s</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.track === s
~~~
