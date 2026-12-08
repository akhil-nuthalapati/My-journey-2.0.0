# worker.onerror

[Module](README.md) · [Source at line 43](../../../src/renderer/playground.js#L43)

Implements worker.onerror in inline callback.

**Inputs** <code>e</code>

**Enclosing function** <code>inline callback</code>

**Calls** <code>reject</code>, <code>Error</code>

**Return expressions** <code>reject(Error(e.message))</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
e=>reject(Error(e.message))
~~~
