# q("[data-answer]").onclick

[Module](README.md) · [Source at line 61](../../../src/renderer/study-studio.js#L61)

Implements q("[data-answer]").onclick in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>m.draft.trim</code>, <code>m.answers.push</code>, <code>finish</code>, <code>save</code>, <code>draw</code>

**Assignments** <code>m.draft</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{if(!m.draft.trim())return;m.answers.push(m.draft);m.draft="";if(m.answers.length===2)finish();else {save();draw();}}
~~~
