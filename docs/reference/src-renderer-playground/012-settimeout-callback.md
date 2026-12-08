# setTimeout callback

[Module](README.md) · [Source at line 42](../../../src/renderer/playground.js#L42)

Callback supplied to setTimeout inside inline callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>inline callback</code>

**Calls** <code>reject</code>, <code>Error</code>

**Return expressions** <code>reject(Error("Query exceeded five seconds."))</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
()=>reject(Error("Query exceeded five seconds."))
~~~
