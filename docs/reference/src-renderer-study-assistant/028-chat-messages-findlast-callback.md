# chat?.messages.findLast callback

[Module](README.md) · [Source at line 71](../../../src/renderer/study-assistant.js#L71)

Callback supplied to chat?.messages.findLast inside get("note").onclick.

**Inputs** <code>m</code>

**Enclosing function** <code>get("note").onclick</code>

**Return expressions** <code>m.role==="assistant"</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
m=>m.role==="assistant"
~~~
