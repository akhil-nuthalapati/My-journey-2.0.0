# todayPage

[Module](README.md) · [Source at line 96](../../../src/renderer/app.js#L96)

Select unfinished work for today, display the focus clock, surface due recalls and list overdue tasks.

**Inputs** No explicit parameters.

**Calls** <code>state.tasks.filter</code>, <code>tasks.find</code>, <code>panel</code>, <code>escape</code>, <code>fmt</code>, <code>button</code>, <code>nextLesson</code>, <code>late.map(t=&gt;'&lt;div class="row"&gt;&lt;span&gt;'+escape(t.title)+'&lt;/span&gt;'+button("Mo…</code>, <code>late.map</code>, <code>Object.values(state.studio.recall).filter</code>, <code>Object.values</code>, <code>controls</code> (additional operations appear in the source below).

**Return expressions** <code>hero+(due?panel(button("Review "+due+" due problems","tool","Revision")):"")+panel(controls()+rows(tasks))+overdue</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function todayPage(){
  const tasks=state.tasks.filter(t=>t.date===today), next=tasks.find(t=>!t.done);
  const late=state.tasks.filter(t=>t.date<today&&!t.done);
  const hero=panel('<small>'+escape(fmt(today))+'</small><h2>'+escape(next?.title||"Resume your learning")+'</h2><p>'+escape(next?next.track+" · "+next.min+" min":"Continue from your last lesson.")+'</p>'+
    (next?button("Continue studying","start-task",next.id,"primary"):button("Continue chapter","nav",nextLesson(),"primary"))+
    (state.preferences.lastLesson&&next?" "+button("Resume last lesson","nav",nextLesson()):"")+
    '<div class="focus-line"><span class="clock"></span>'+button(state.end?"Reset timer":"Start focus timer","timer")+'</div>',"today-hero");
  const overdue=late.length?'<details class="panel"><summary>Earlier unfinished tasks ('+late.length+')</summary>'+late.map(t=>'<div class="row"><span>'+escape(t.title)+'</span>'+button("Move to today · +"+t.min+" min","move-today",t.id)+'</div>').join("")+'</details>':"";
  const due=Object.values(state.studio.recall).filter(r=>r.due<=today).length;
  return hero+(due?panel(button("Review "+due+" due problems","tool","Revision")):"")+panel(controls()+rows(tasks))+overdue;
}
~~~
