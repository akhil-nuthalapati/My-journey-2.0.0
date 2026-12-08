# finish

[Module](README.md) · [Source at line 60](../../../src/renderer/study-studio.js#L60)

Coordinates <code>save</code>, <code>draw</code> inside draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>save</code>, <code>draw</code>

**Assignments** <code>m.finished</code>, <code>m.draft</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{m.finished=true;m.draft="";save();draw();}
~~~
