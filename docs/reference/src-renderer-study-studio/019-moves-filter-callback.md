# moves.filter callback

[Module](README.md) · [Source at line 35](../../../src/renderer/study-studio.js#L35)

Callback supplied to moves.filter inside target.querySelector("button").onclick.

**Inputs** <code>m</code>

**Enclosing function** <code>target.querySelector("button").onclick</code>

**Calls** <code>state.tasks.find</code>

**Assignments** <code>t.date</code>

**Return expressions** <code>false</code>, <code>true</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
m=>{const t=state.tasks.find(t=>t.id===m.id);if(!t||t.done||t.date!==m.from)return false;t.date=m.to;return true;}
~~~
