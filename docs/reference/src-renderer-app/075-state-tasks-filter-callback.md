# state.tasks.filter callback

[Module](README.md) · [Source at line 492](../../../src/renderer/app.js#L492)

Callback supplied to state.tasks.filter inside Array.from callback.

**Inputs** <code>t</code>

**Enclosing function** <code>Array.from callback</code>

**Return expressions** <code>t.date===d</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
t=>t.date===d
~~~
