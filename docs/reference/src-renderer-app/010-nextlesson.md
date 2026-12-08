# nextLesson

[Module](README.md) · [Source at line 75](../../../src/renderer/app.js#L75)

Resolve the saved lesson route or select the initial JDBC concept for a new learner.

**Inputs** No explicit parameters.

**Calls** <code>library.findIndex</code>, <code>Object.keys(tracks).find</code>, <code>Object.keys</code>, <code>studyRoute</code>

**Return expressions** <code>state.preferences.lastLesson</code>, <code>studyRoute(grp,index,library[index].concepts[0].name)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function nextLesson(){
  if(state.preferences.lastLesson)return state.preferences.lastLesson;
  const index=library.findIndex(s=>s.name==="JDBC");
  const grp=Object.keys(tracks).find(k=>tracks[k].includes("JDBC"));
  return studyRoute(grp,index,library[index].concepts[0].name);
}
~~~
