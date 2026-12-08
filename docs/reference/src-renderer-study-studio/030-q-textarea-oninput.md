# q("textarea").oninput

[Module](README.md) · [Source at line 59](../../../src/renderer/study-studio.js#L59)

Implements q("textarea").oninput in draw.

**Inputs** <code>e</code>

**Enclosing function** <code>draw</code>

**Calls** <code>save</code>

**Assignments** <code>m.draft</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
e=>{m.draft=e.target.value;save();}
~~~
