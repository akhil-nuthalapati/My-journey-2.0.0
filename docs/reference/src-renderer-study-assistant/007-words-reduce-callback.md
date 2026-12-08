# words.reduce callback

[Module](README.md) · [Source at line 30](../../../src/renderer/study-assistant.js#L30)

Callback supplied to words.reduce inside rows.map callback.

**Inputs** <code>s</code>, <code>w</code>

**Enclosing function** <code>rows.map callback</code>

**Calls** <code>row.title.toLowerCase().includes</code>, <code>row.title.toLowerCase</code>, <code>row.text.toLowerCase().includes</code>, <code>row.text.toLowerCase</code>

**Return expressions** <code>s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
(s,w)=>s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0)
~~~
