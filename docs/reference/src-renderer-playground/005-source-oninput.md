# source.oninput

[Module](README.md) · [Source at line 30](../../../src/renderer/playground.js#L30)

Implements source.oninput in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>save</code>

**Assignments** <code>record.scripts[key]</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
()=>{record.scripts[key]=source.value;save();}
~~~
