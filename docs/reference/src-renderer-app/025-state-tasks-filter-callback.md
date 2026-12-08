# state.tasks.filter callback

[Module](README.md) · [Source at line 98](../../../src/renderer/app.js#L98)

Callback supplied to state.tasks.filter inside todayPage.

**Inputs** <code>t</code>

**Enclosing function** <code>todayPage</code>

**Return expressions** <code>t.date&lt;today&amp;&amp;!t.done</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
t=>t.date<today&&!t.done
~~~
