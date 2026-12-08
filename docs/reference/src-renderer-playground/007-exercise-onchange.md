# exercise.onchange

[Module](README.md) · [Source at line 32](../../../src/renderer/playground.js#L32)

Implements exercise.onchange in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>Number</code>, <code>save</code>, <code>draw</code>

**Assignments** <code>record.lab</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
()=>{record.lab=Number(exercise.value);save();draw();}
~~~
