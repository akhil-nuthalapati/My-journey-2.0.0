# btn.onclick

[Module](README.md) · [Source at line 50](../../../src/renderer/study-studio.js#L50)

Implements btn.onclick in b.querySelectorAll("[data-project]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>b.querySelectorAll("[data-project]").forEach callback</code>

**Calls** <code>tutor.open</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{const p=s.projects[+btn.dataset.project];tutor.open("Build a project walkthrough from my evidence",p.title+"\n"+p.evidence);}
~~~
