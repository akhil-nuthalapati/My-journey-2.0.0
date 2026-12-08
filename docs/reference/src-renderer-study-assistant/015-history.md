# history

[Module](README.md) · [Source at line 42](../../../src/renderer/study-assistant.js#L42)

Coordinates <code>get</code>, <code>select.replaceChildren</code>, <code>select.add</code>, <code>logs</code> inside mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>get</code>, <code>select.replaceChildren</code>, <code>select.add</code>, <code>logs</code>

**Assignments** <code>select.value</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function history(){
    const select=get("history");select.replaceChildren(new Option("New conversation",""));
    for(const c of state.studio.chats)select.add(new Option(c.title,c.id));
    select.value=chat?.id||"";logs();
  }
~~~
