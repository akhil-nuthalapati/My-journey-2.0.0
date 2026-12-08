# makeIndex

[Module](README.md) · [Source at line 12](../../../src/renderer/study-assistant.js#L12)

Build navigable local search records from lessons, chapters and learner-authored material.

**Inputs** <code>state</code>, <code>library</code>, <code>tracks</code>

**Calls** <code>library.entries</code>, <code>Object.keys(tracks).find</code>, <code>Object.keys</code>, <code>rows.push</code>, <code>[...c.points,...c.questions].join</code>, <code>JSON.stringify</code>, <code>chapters.entries</code>, <code>[...(lesson?.points&#124;&#124;[]),...(lesson?.questions&#124;&#124;[])].join</code>, <code>Object.entries</code>, <code>[briefs[url.split("/").filter(Boolean).pop()],r.attempt].filter(Boolean).j…</code>, <code>[briefs[url.split("/").filter(Boolean).pop()],r.attempt].filter</code>, <code>url.split("/").filter(Boolean).pop</code> (additional operations appear in the source below).

**Return expressions** <code>rows</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function makeIndex(state,library,tracks){
  const rows=[];
  for(const [i,subject] of library.entries()){
    const group=Object.keys(tracks).find(k=>tracks[k].includes(subject.name));
    for(const c of subject.concepts)rows.push({title:subject.name+" · "+c.name,text:[...c.points,...c.questions].join("\n"),route:"study/"+JSON.stringify([group,i,c.name])});
  }
  for(const [i,chapter] of chapters.entries())for(const concept of chapter.concepts){
    const lesson=chapter.lessons?.[concept];
    rows.push({title:chapter.name+" · "+concept,text:[...(lesson?.points||[]),...(lesson?.questions||[])].join("\n"),route:"study/"+JSON.stringify(["DSA practice",-i-1,concept])});
  }
  rows.push({title:"Study notes",text:state.notes,route:"Notes"});
  for(const [url,r] of Object.entries(state.problemWork))rows.push({title:r.title,text:[briefs[url.split("/").filter(Boolean).pop()],r.attempt].filter(Boolean).join("\n"),route:problemRoute(url,r.title,"My attempt")});
  for(const m of state.studio.mistakes)rows.push({title:m.tag+" · "+m.title,text:m.text,route:m.route||"Study tools"});
  for(const p of state.studio.projects)rows.push({title:p.title,text:p.evidence,route:"Study tools"});
  return rows;
}
~~~
