# rows.map callback

[Module](README.md) · [Source at line 30](../../../src/renderer/study-assistant.js#L30)

Callback supplied to rows.map inside findPassages.

**Inputs** <code>row</code>

**Enclosing function** <code>findPassages</code>

**Calls** <code>words.reduce</code>

**Return expressions** <code>{row,score:words.reduce((s,w)=&gt;s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0),0)}</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
row=>({row,score:words.reduce((s,w)=>s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0),0)})
~~~
