# startTask

[Module](README.md) · [Source at line 81](../../../src/renderer/app.js#L81)

Resolve a scheduled task into its exercise, subject concept or standalone task page.

**Inputs** <code>t</code>

**Calls** <code>nav</code>, <code>problemRoute</code>, <code>t.title.replace</code>, <code>studyUnit</code>, <code>studyRoute</code>, <code>unit.concepts.find</code>, <code>(t.track+" "+t.title).toLowerCase</code>, <code>Object.values(tracks).flat().some</code>, <code>Object.values(tracks).flat</code>, <code>Object.values</code>, <code>library.flatMap((subject,i)=&gt;subject.concepts.map(c=&gt;({subject,i,c,rank:sc…</code>, <code>library.flatMap</code> (additional operations appear in the source below).

**Return expressions** <code>nav(problemRoute(t.url,t.title.replace(/^(Retry&amp;#124;Solve) · /,"")))</code>, <code>nav(studyRoute("DSA practice",t.pattern,unit.concepts.find(c=&gt;t.title.includes(c))&amp;#124;&amp;#124;unit.concepts[0]))</code>, <code>nav(studyRoute("DSA practice",-1))</code>, <code>nav("task/"+t.id)</code>, <code>nav(studyRoute(Object.keys(tracks).find(k=&gt;tracks[k].includes(subject.name)),i,c.name))</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function startTask(t){
  if(t.url)return nav(problemRoute(t.url,t.title.replace(/^(Retry|Solve) · /,"")));
  if(t.pattern!==undefined){
    const unit=studyUnit(t.pattern);
    return nav(studyRoute("DSA practice",t.pattern,unit.concepts.find(c=>t.title.includes(c))||unit.concepts[0]));
  }
  if(t.track==="DSA")return nav(studyRoute("DSA practice",-1));
  const text=(t.track+" "+t.title).toLowerCase();
  const score=(name)=>name.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&text.includes(w)).length;
  const knownTrack=Object.values(tracks).flat().some(name=>text.includes(name.toLowerCase()));
  if(!knownTrack)return nav("task/"+t.id);
  const ranked=library.flatMap((subject,i)=>subject.concepts.map(c=>({subject,i,c,rank:score(subject.name)*2+score(c.name)}))).sort((a,b)=>b.rank-a.rank);
  if(ranked[0]?.rank){const {subject,i,c}=ranked[0];return nav(studyRoute(Object.keys(tracks).find(k=>tracks[k].includes(subject.name)),i,c.name));}
  return nav("task/"+t.id);
}
~~~
