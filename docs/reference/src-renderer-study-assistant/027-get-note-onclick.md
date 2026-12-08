# get("note").onclick

[Module](README.md) · [Source at line 71](../../../src/renderer/study-assistant.js#L71)

Implements get("note").onclick in mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>chat?.messages.findLast</code>, <code>save</code>

**Assignments** <code>state.notes</code>, <code>status.textContent</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
()=>{const reply=chat?.messages.findLast(m=>m.role==="assistant");if(reply){state.notes+="\n\n"+reply.content;save();status.textContent="Saved to Notes.";}}
~~~
