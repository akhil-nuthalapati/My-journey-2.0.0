# state.tasks.filter callback

[Module](README.md) · [Source at line 97](../../../src/renderer/app.js#L97)

Callback supplied to state.tasks.filter inside todayPage.

**Inputs** <code>t</code>

**Enclosing function** <code>todayPage</code>

**Return expressions** <code>t.date===today</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
t=>t.date===today
~~~
