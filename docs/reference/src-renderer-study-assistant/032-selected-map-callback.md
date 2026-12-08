# selected.map callback

[Module](README.md) · [Source at line 80](../../../src/renderer/study-assistant.js#L80)

Callback supplied to selected.map inside get("send").onclick.

**Inputs** <code>s</code>

**Enclosing function** <code>get("send").onclick</code>

**Return expressions** <code>s.title+"\n"+s.text</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
s=>s.title+"\n"+s.text
~~~
