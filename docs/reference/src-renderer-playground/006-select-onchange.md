# select.onchange

[Module](README.md) · [Source at line 31](../../../src/renderer/playground.js#L31)

Implements select.onchange in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>save</code>, <code>draw</code>

**Assignments** <code>record.lang</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
()=>{record.lang=select.value;save();draw();}
~~~
