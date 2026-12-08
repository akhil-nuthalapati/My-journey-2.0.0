# state.studio.chats.find callback

[Module](README.md) · [Source at line 66](../../../src/renderer/study-assistant.js#L66)

Callback supplied to state.studio.chats.find inside get("history").onchange.

**Inputs** <code>c</code>

**Enclosing function** <code>get("history").onchange</code>

**Calls** <code>get</code>

**Return expressions** <code>c.id===get("history").value</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
c=>c.id===get("history").value
~~~
