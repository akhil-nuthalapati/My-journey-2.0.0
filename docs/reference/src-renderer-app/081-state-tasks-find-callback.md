# state.tasks.find callback

[Module](README.md) · [Source at line 520](../../../src/renderer/app.js#L520)

Callback supplied to state.tasks.find inside render.

**Inputs** <code>t</code>

**Enclosing function** <code>render</code>

**Calls** <code>route.slice</code>

**Return expressions** <code>t.id===route.slice(5)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
t=>t.id===route.slice(5)
~~~
