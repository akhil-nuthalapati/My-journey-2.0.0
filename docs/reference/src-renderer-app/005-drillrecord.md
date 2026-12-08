# drillRecord

[Module](README.md) · [Source at line 55](../../../src/renderer/app.js#L55)

Produces <code>state.practice.records[exercises[state.practice.item][1]]??={}</code>.

**Inputs** No explicit parameters.

**Assignments** <code>state.practice.records[exercises[state.practice.item][1]]</code>

**Return expressions** <code>state.practice.records[exercises[state.practice.item][1]]??={}</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
()=>state.practice.records[exercises[state.practice.item][1]]??={}
~~~
