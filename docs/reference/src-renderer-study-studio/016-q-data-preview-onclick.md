# q("[data-preview]").onclick

[Module](README.md) · [Source at line 31](../../../src/renderer/study-studio.js#L31)

Implements q("[data-preview]").onclick in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>Number</code>, <code>q</code>, <code>Number.isInteger</code>, <code>q("input").reportValidity</code>, <code>previewRepair</code>, <code>moves.map(m=&gt;'&lt;p&gt;'+escape(m.title)+' · '+m.from+' → '+m.to+(m.from&lt;"2027-0…</code>, <code>moves.map</code>, <code>target.querySelector</code>

**Assignments** <code>target.innerHTML</code>, <code>target.querySelector("button").onclick</code>

**Return expressions** <code>q("input").reportValidity()</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{
        const minutes=Number(q("input").value);if(!Number.isInteger(minutes)||minutes<1||minutes>1440)return q("input").reportValidity();
        const {moves,unplaced}=previewRepair(state.tasks,today,minutes,q("select").selectedIndex===1);
        const target=q("[data-preview-list]");target.innerHTML=moves.map(m=>'<p>'+escape(m.title)+' · '+m.from+' → '+m.to+(m.from<"2027-05-06" && m.to>="2027-05-06"?" · crosses the five-month checkpoint":"")+'</p>').join("")+'<p>'+unplaced.length+' tasks exceed the available time this week.</p>'+ (moves.length?'<button>Apply these moves</button>':'<p>No moves to apply.</p>');
        if(moves.length)target.querySelector("button").onclick=()=>{s.lastRepair=moves.filter(m=>{const t=state.tasks.find(t=>t.id===m.id);if(!t||t.done||t.date!==m.from)return false;t.date=m.to;return true;});save();draw();};
      }
~~~
