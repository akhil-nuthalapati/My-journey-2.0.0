# state.tasks.filter(t=>!t.done&&t.date>=recallDate(0)).slice(0,12).map callback

[Module](README.md) · [Source at line 53](../../../src/renderer/study-assistant.js#L53)

Callback supplied to state.tasks.filter(t=>!t.done&&t.date>=recallDate(0)).slice(0,12).map inside context.

**Inputs** <code>t</code>

**Enclosing function** <code>context</code>

**Return expressions** <code>t.date+" "+t.title+" "+t.min+" min"</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
t=>t.date+" "+t.title+" "+t.min+" min"
~~~
