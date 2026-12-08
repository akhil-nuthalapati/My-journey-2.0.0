# state.tasks.filter(t=>t.date===d).reduce callback

[Module](README.md) · [Source at line 492](../../../src/renderer/app.js#L492)

Callback supplied to state.tasks.filter(t=>t.date===d).reduce inside Array.from callback.

**Inputs** <code>n</code>, <code>t</code>

**Enclosing function** <code>Array.from callback</code>

**Return expressions** <code>n+t.min</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(n,t)=>n+t.min
~~~
