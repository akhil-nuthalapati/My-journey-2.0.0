# state.tasks.filter callback

[Module](README.md) · [Source at line 53](../../../src/renderer/study-assistant.js#L53)

Callback supplied to state.tasks.filter inside context.

**Inputs** <code>t</code>

**Enclosing function** <code>context</code>

**Calls** <code>recallDate</code>

**Return expressions** <code>!t.done&amp;&amp;t.date&gt;=recallDate(0)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
t=>!t.done&&t.date>=recallDate(0)
~~~
