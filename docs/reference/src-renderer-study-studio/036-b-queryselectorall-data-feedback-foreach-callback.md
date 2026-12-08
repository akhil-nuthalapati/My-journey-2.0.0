# b.querySelectorAll("[data-feedback]").forEach callback

[Module](README.md) · [Source at line 66](../../../src/renderer/study-studio.js#L66)

Callback supplied to b.querySelectorAll("[data-feedback]").forEach inside draw.

**Inputs** <code>btn</code>

**Enclosing function** <code>draw</code>

**Assignments** <code>btn.onclick</code>

**Return expressions** <code>btn.onclick=()=&gt;{const m=s.mocks.find(x=&gt;x.id===btn.dataset.feedback),ex=exercises[m.exercise];tutor.open("Explain the …</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
btn=>btn.onclick=()=>{const m=s.mocks.find(x=>x.id===btn.dataset.feedback),ex=exercises[m.exercise];tutor.open("Explain the solution","Review each answer against this rubric.\n"+[ex[2],m.answers[0],ex[4],m.answers[1],ex[3]].join("\n"));}
~~~
