# api.onTutorText callback

[Module](README.md) · [Source at line 79](../../../src/renderer/study-assistant.js#L79)

Callback supplied to api.onTutorText inside get("send").onclick.

**Inputs** <code>t</code>

**Enclosing function** <code>get("send").onclick</code>

**Assignments** <code>live.textContent</code>, <code>status.textContent</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
t=>{live.textContent+=t;status.textContent="Generating…";}
~~~
