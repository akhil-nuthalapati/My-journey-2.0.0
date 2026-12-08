# copy.onclick

[Module](README.md) · [Source at line 27](../../../src/renderer/playground.js#L27)

Implements copy.onclick in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>confirm</code>, <code>source.oninput</code>

**Assignments** <code>source.value</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
()=>{if(source.value!==starters[record.lang]&&!confirm("Replace the current editor text with your saved attempt?"))return;source.value=state.problemWork[url].attempt;source.oninput();}
~~~
