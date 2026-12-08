# host.querySelectorAll("[data-flag]").forEach callback

[Module](README.md) · [Source at line 20](../../../src/renderer/practice-workspace.js#L20)

Callback supplied to host.querySelectorAll("[data-flag]").forEach inside practicePage.

**Inputs** <code>input</code>

**Enclosing function** <code>practicePage</code>

**Assignments** <code>input.onchange</code>

**Return expressions** <code>input.onchange=()=&gt;{ if(input.dataset.flag==="solved")state.reviewed[url]=input.checked; else record[input.dataset.flag…</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
input=>input.onchange=()=>{
    if(input.dataset.flag==="solved")state.reviewed[url]=input.checked;
    else record[input.dataset.flag]=input.checked;
    save();
  }
~~~
