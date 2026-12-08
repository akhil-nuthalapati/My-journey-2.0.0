# b.querySelectorAll("[data-project]").forEach callback

[Module](README.md) · [Source at line 50](../../../src/renderer/study-studio.js#L50)

Callback supplied to b.querySelectorAll("[data-project]").forEach inside draw.

**Inputs** <code>btn</code>

**Enclosing function** <code>draw</code>

**Assignments** <code>btn.onclick</code>

**Return expressions** <code>btn.onclick=()=&gt;{const p=s.projects[+btn.dataset.project];tutor.open("Build a project walkthrough from my evidence",p.t…</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
btn=>btn.onclick=()=>{const p=s.projects[+btn.dataset.project];tutor.open("Build a project walkthrough from my evidence",p.title+"\n"+p.evidence);}
~~~
