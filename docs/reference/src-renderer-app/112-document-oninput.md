# document.oninput

[Module](README.md) · [Source at line 842](../../../src/renderer/app.js#L842)

Implements document.oninput.

**Inputs** <code>e</code>

**Calls** <code>filterProblems</code>, <code>["attempt","mistake"].includes</code>, <code>drillRecord</code>, <code>save</code>, <code>render</code>

**Assignments** <code>drillRecord()[e.target.id]</code>, <code>state.notes</code>

**Return expressions** <code>filterProblems(e.target.value)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e) => {
 if(e.target.id==="nc-query")return filterProblems(e.target.value);
 if(["attempt","mistake"].includes(e.target.id)){drillRecord()[e.target.id]=e.target.value;save()}
  if (e.target.id === "search") render();
  if (e.target.id === "notes") {
    state.notes = e.target.value;
    save();
  }
}
~~~
