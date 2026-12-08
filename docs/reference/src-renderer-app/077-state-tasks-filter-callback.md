# state.tasks.filter callback

[Module](README.md) · [Source at line 495](../../../src/renderer/app.js#L495)

Callback supplied to state.tasks.filter inside render.

**Inputs** <code>t</code>

**Enclosing function** <code>render</code>

**Return expressions** <code>t.date === day</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.date === day
~~~
