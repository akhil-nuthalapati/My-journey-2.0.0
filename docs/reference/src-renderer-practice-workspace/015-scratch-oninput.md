# scratch.oninput

[Module](README.md) · [Source at line 37](../../../src/renderer/practice-workspace.js#L37)

Implements scratch.oninput in practicePage.

**Inputs** No explicit parameters.

**Enclosing function** <code>practicePage</code>

**Calls** <code>save</code>

**Assignments** <code>record.attempt</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
()=>{record.attempt=scratch.value;save();}
~~~
