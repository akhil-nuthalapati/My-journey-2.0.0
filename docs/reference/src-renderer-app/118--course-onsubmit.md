# $("#course").onsubmit

[Module](README.md) · [Source at line 915](../../../src/renderer/app.js#L915)

Implements $("#course").onsubmit.

**Inputs** <code>event</code>

**Calls** <code>event.preventDefault</code>, <code>form.get</code>, <code>studyUnit</code>, <code>links.some</code>, <code>links.push</code>, <code>save</code>, <code>$("#course-dialog").close</code>, <code>$</code>, <code>nav</code>, <code>problemRoute</code>, <code>api.generateSolution(url.href,form.get("name"),form.get("statement")&#124;&#124;"",s…</code>, <code>api.generateSolution</code> (additional operations appear in the source below).

**Assignments** <code>state.customLinks[studyUnit(selected).name]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async (event) => {
  event.preventDefault();
  const form = new FormData(event.target),
    url = new URL(form.get("url"));
  if (url.protocol !== "https:") return;
  const links = (state.customLinks[studyUnit(selected).name] ??= []);
  if (!links.some((p) => p.url === url.href))
    links.push({ title: form.get("name"), url: url.href,statement:form.get("statement")||"" });
  await save();
  $("#course-dialog").close();
  if(form.get("statement")||url.hostname==="leetcode.com"){
    nav(problemRoute(url.href,form.get("name")));
    api.generateSolution(url.href,form.get("name"),form.get("statement")||"",state.preferences.ollamaModel).then(()=>{if(stack[pos]==="solution/"+JSON.stringify([url.href,form.get("name")]))render()}).catch(e=>{const msg=$("#generation-status");if(msg)msg.textContent=e.message});
  }else render();
}
~~~
