# stdin.oninput

[Module](README.md) · [Source at line 33](../../../src/renderer/playground.js#L33)

Implements stdin.oninput in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>save</code>

**Assignments** <code>record.input</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
()=>{record.input=stdin.value;save();}
~~~
