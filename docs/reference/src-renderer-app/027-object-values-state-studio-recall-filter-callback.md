# Object.values(state.studio.recall).filter callback

[Module](README.md) · [Source at line 104](../../../src/renderer/app.js#L104)

Callback supplied to Object.values(state.studio.recall).filter inside todayPage.

**Inputs** <code>r</code>

**Enclosing function** <code>todayPage</code>

**Return expressions** <code>r.due&lt;=today</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
r=>r.due<=today
~~~
