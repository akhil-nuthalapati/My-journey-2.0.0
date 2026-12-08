# get("history").onchange

[Module](README.md) · [Source at line 66](../../../src/renderer/study-assistant.js#L66)

Implements get("history").onchange in mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>state.studio.chats.find</code>, <code>logs</code>

**Assignments** <code>chat</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
()=>{chat=state.studio.chats.find(c=>c.id===get("history").value)||null;logs();}
~~~
