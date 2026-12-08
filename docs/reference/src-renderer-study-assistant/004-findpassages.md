# findPassages

[Module](README.md) · [Source at line 28](../../../src/renderer/study-assistant.js#L28)

Score terms in titles and body text, then return up to eight matching records.

**Inputs** <code>rows</code>, <code>query</code>

**Calls** <code>query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter</code>, <code>query.toLowerCase().split</code>, <code>query.toLowerCase</code>, <code>rows.map(row=&gt;({row,score:words.reduce((s,w)=&gt;s+(row.title.toLowerCase().i…</code>, <code>rows.map</code>

**Return expressions** <code>rows.map(row=&gt;({row,score:words.reduce((s,w)=&gt;s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().inclu…</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function findPassages(rows,query){
  const words=query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>1);
  return rows.map(row=>({row,score:words.reduce((s,w)=>s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0),0)})).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,8).map(r=>r.row);
}
~~~
