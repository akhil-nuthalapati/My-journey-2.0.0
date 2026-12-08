# body.querySelector("form").onsubmit

[Module](README.md) · [Source at line 30](../../../src/renderer/practice-workspace.js#L30)

Implements body.querySelector("form").onsubmit in practicePage.

**Inputs** <code>e</code>

**Enclosing function** <code>practicePage</code>

**Calls** <code>e.preventDefault</code>, <code>state.studio.mistakes.push</code>, <code>crypto.randomUUID</code>, <code>problemRoute</code>, <code>f.get</code>, <code>recordRecall</code>, <code>save</code>, <code>due</code>, <code>e.target.reset</code>, <code>body.querySelector</code>

**Assignments** <code>body.querySelector("[role=status]").textContent</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
e=>{e.preventDefault();const f=new FormData(e.target);state.studio.mistakes.push({id:crypto.randomUUID(),title,route:problemRoute(url,title),tag:f.get("tag"),text:f.get("text")});recordRecall(state,url,title,"Used a hint");save();due();e.target.reset();body.querySelector("[role=status]").textContent="Mistake saved and recall scheduled.";}
~~~
