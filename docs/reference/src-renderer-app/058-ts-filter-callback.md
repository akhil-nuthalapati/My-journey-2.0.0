# ts.filter callback

[Module](README.md) · [Source at line 326](../../../src/renderer/app.js#L326)

Callback supplied to ts.filter inside [...new Set(state.tasks.map((t) => t.track))]
          .map callback.

**Inputs** <code>t</code>

**Enclosing function** <code>[...new Set(state.tasks.map((t) =&gt; t.track))]
          .map callback</code>

**Return expressions** <code>t.done</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.done
~~~
