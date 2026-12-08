# target.querySelector("button").onclick

[Module](README.md) · [Source at line 35](../../../src/renderer/study-studio.js#L35)

Implements target.querySelector("button").onclick in q("[data-preview]").onclick.

**Inputs** No explicit parameters.

**Enclosing function** <code>q("[data-preview]").onclick</code>

**Calls** <code>moves.filter</code>, <code>save</code>, <code>draw</code>

**Assignments** <code>s.lastRepair</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{s.lastRepair=moves.filter(m=>{const t=state.tasks.find(t=>t.id===m.id);if(!t||t.done||t.date!==m.from)return false;t.date=m.to;return true;});save();draw();}
~~~
