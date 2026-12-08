# q("form").onsubmit

[Module](README.md) · [Source at line 56](../../../src/renderer/study-studio.js#L56)

Implements q("form").onsubmit in draw.

**Inputs** <code>e</code>

**Enclosing function** <code>draw</code>

**Calls** <code>e.preventDefault</code>, <code>s.mocks.push</code>, <code>crypto.randomUUID</code>, <code>f.get</code>, <code>Number</code>, <code>Date.now</code>, <code>save</code>, <code>draw</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
e=>{e.preventDefault();const f=new FormData(e.target);s.mocks.push({id:crypto.randomUUID(),role:f.get("role"),exercise:Number(f.get("exercise")),end:Date.now()+Number(f.get("minutes"))*60000,answers:[],draft:""});save();draw();}
~~~
