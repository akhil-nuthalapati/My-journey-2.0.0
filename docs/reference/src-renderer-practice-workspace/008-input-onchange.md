# input.onchange

[Module](README.md) · [Source at line 20](../../../src/renderer/practice-workspace.js#L20)

Implements input.onchange in host.querySelectorAll("[data-flag]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>host.querySelectorAll("[data-flag]").forEach callback</code>

**Calls** <code>save</code>

**Assignments** <code>state.reviewed[url]</code>, <code>record[input.dataset.flag]</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
()=>{
    if(input.dataset.flag==="solved")state.reviewed[url]=input.checked;
    else record[input.dataset.flag]=input.checked;
    save();
  }
~~~
