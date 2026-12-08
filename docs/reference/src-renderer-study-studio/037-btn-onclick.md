# btn.onclick

[Module](README.md) · [Source at line 66](../../../src/renderer/study-studio.js#L66)

Implements btn.onclick in b.querySelectorAll("[data-feedback]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>b.querySelectorAll("[data-feedback]").forEach callback</code>

**Calls** <code>s.mocks.find</code>, <code>tutor.open</code>, <code>[ex[2],m.answers[0],ex[4],m.answers[1],ex[3]].join</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{const m=s.mocks.find(x=>x.id===btn.dataset.feedback),ex=exercises[m.exercise];tutor.open("Explain the solution","Review each answer against this rubric.\n"+[ex[2],m.answers[0],ex[4],m.answers[1],ex[3]].join("\n"));}
~~~
