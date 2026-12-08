# state.tasks .filter callback

[Module](README.md) · [Source at line 474](../../../src/renderer/app.js#L474)

Callback supplied to state.tasks
          .filter inside render.

**Inputs** <code>t</code>

**Enclosing function** <code>render</code>

**Calls** <code>(t.title + " " + t.track).toLowerCase().includes</code>, <code>(t.title + " " + t.track).toLowerCase</code>

**Return expressions** <code>(t.title + " " + t.track).toLowerCase().includes(q)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => (t.title + " " + t.track).toLowerCase().includes(q)
~~~
