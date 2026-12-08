# byId

[Module](README.md) · [Source at line 18](../../../src/renderer/workspace-tools.js#L18)

Produces <code>[...new Map([...b,...a].map(t=&gt;[t.id,t])).values()]</code> inside mergeWorkspace.

**Inputs** <code>a</code>, <code>b</code>

**Enclosing function** <code>mergeWorkspace</code>

**Calls** <code>new Map([...b,...a].map(t=&gt;[t.id,t])).values</code>, <code>[...b,...a].map</code>

**Return expressions** <code>[...new Map([...b,...a].map(t=&gt;[t.id,t])).values()]</code>

[See this feature in the running application](../../images/repair.png)

## Implementation

~~~javascript
(a,b)=>[...new Map([...b,...a].map(t=>[t.id,t])).values()]
~~~
