# editor

[Module](README.md) · [Source at line 619](../../../src/renderer/app.js#L619)

Populate the task dialog with an existing task or new-task defaults.

**Inputs** <code>t = { title: "", track: "DSA", date: day, min: 35 }</code>

**Calls** <code>$</code>, <code>[</code>, <code>state.tasks.map</code>, <code>f.elements.title.setAttribute</code>, <code>$("dialog").showModal</code>

**Assignments** <code>editId</code>, <code>f.elements[k].value</code>, <code>$("#tracks").innerHTML</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function editor(t = { title: "", track: "DSA", date: day, min: 35 }) {
  editId = t.id;
  const f = $("form");
  for (const k of ["title", "track", "date", "min"]) f.elements[k].value = t[k];
  $("#tracks").innerHTML = [
    ...new Set([
      ...state.tasks.map((t) => t.track),
      "OS",
      "Networks",
      "Aptitude",
      "Verbal",
      "Logical reasoning",
    ]),
  ]
    .map((s) => '<option value="' + escape(s) + '">')
    .join("");
  f.elements.title.setAttribute("list", "patterns");
  $("dialog").showModal();
}
~~~
