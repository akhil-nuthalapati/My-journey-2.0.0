# logs

[Module](README.md) · [Source at line 37](../../../src/renderer/study-assistant.js#L37)

Coordinates <code>get("log").replaceChildren</code>, <code>get</code>, <code>document.createElement</code>, <code>get("log").append</code> inside mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>get("log").replaceChildren</code>, <code>get</code>, <code>document.createElement</code>, <code>get("log").append</code>

**Assignments** <code>p.textContent</code>, <code>link.textContent</code>, <code>link.onclick</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function logs(){
    get("log").replaceChildren();
    for(const m of chat?.messages||[]){const p=document.createElement("p");p.textContent=(m.role==="user"?"You":"Tutor")+" · "+m.content;get("log").append(p);
      if(m.role==="assistant")for(const source of m.sources||[]){if(typeof source==="string")continue;const link=document.createElement("button");link.textContent=source.title;link.onclick=()=>nav(source.route);get("log").append(link);}}
  }
~~~
