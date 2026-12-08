# worker.onmessage

[Module](README.md) · [Source at line 43](../../../src/renderer/playground.js#L43)

Implements worker.onmessage in inline callback.

**Inputs** <code>e</code>

**Enclosing function** <code>inline callback</code>

**Calls** <code>resolve</code>

**Return expressions** <code>resolve(e.data)</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
e=>resolve(e.data)
~~~
