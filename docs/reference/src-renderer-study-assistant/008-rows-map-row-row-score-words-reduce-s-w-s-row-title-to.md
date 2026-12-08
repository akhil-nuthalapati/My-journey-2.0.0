# rows.map(row=>({row,score:words.reduce((s,w)=>s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0),0)})).filter callback

[Module](README.md) · [Source at line 30](../../../src/renderer/study-assistant.js#L30)

Callback supplied to rows.map(row=>({row,score:words.reduce((s,w)=>s+(row.title.toLowerCas… inside findPassages.

**Inputs** <code>r</code>

**Enclosing function** <code>findPassages</code>

**Return expressions** <code>r.score</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>r.score
~~~
