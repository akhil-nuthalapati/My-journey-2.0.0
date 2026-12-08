# previewRepair

[Module](README.md) · [Source at line 1](../../../src/renderer/workspace-tools.js#L1)

Propose dates for overdue tasks within the next seven days and the supplied daily capacity.

**Inputs** <code>tasks</code>, <code>today</code>, <code>budget</code>, <code>spread</code>

**Calls** <code>loads.set</code>, <code>loads.get</code>, <code>tasks.filter(t=&gt;!t.done&amp;&amp;t.date&lt;today).sort</code>, <code>tasks.filter</code>, <code>unplaced.push</code>, <code>date.setDate</code>, <code>date.getDate</code>, <code>key</code>, <code>moves.some</code>, <code>moves.push</code>

**Assignments** <code>date</code>, <code>placed</code>

**Return expressions** <code>{moves,unplaced}</code>

[See this feature in the running application](../../images/repair.png)

## Implementation

~~~javascript
function previewRepair(tasks,today,budget,spread){
  let date=new Date(today+"T12:00:00");const loads=new Map();
  const key=()=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
  for(const t of tasks)if(!t.done&&t.date>=today)loads.set(t.date,(loads.get(t.date)||0)+t.min);
  const moves=[],unplaced=[];
  const pending=tasks.filter(t=>!t.done&&t.date<today).sort((a,b)=>a.date.localeCompare(b.date));
  for(const t of pending){
    if(t.min>budget){unplaced.push(t.title);continue;}
    date=new Date(today+"T12:00:00");let placed=false;
    for(let i=0;i<7;i++,date.setDate(date.getDate()+1)){
      const d=key();if((loads.get(d)||0)+t.min>budget)continue;
      if(spread && moves.some(m=>m.to===d))continue;
      moves.push({id:t.id,title:t.title,from:t.date,to:d});loads.set(d,(loads.get(d)||0)+t.min);placed=true;break;
    }if(!placed)unplaced.push(t.title);
  }return {moves,unplaced};
}
~~~
