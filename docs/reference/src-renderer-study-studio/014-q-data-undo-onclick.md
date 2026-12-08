# q("[data-undo]").onclick

[Module](README.md) · [Source at line 30](../../../src/renderer/study-studio.js#L30)

Implements q("[data-undo]").onclick in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>state.tasks.find</code>, <code>save</code>, <code>draw</code>

**Assignments** <code>t.date</code>, <code>s.lastRepair</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{for(const m of s.lastRepair){const t=state.tasks.find(t=>t.id===m.id);if(t&&!t.done&&t.date===m.to)t.date=m.from;}s.lastRepair=[];save();draw();}
~~~
