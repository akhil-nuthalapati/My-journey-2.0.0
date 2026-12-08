# body.querySelector("[data-variant]").onclick

[Module](README.md) · [Source at line 31](../../../src/renderer/practice-workspace.js#L31)

Implements body.querySelector("[data-variant]").onclick in practicePage.

**Inputs** No explicit parameters.

**Enclosing function** <code>practicePage</code>

**Calls** <code>ctx.tutor.open</code>

**Return expressions** <code>ctx.tutor.open("Create a clearly labelled practice variant","Create a practice variant of "+title+" by changing one con…</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
()=>ctx.tutor.open("Create a clearly labelled practice variant","Create a practice variant of "+title+" by changing one constraint. Explain the new input and expected output.")
~~~
