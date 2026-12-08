# row.reduce callback

[Module](README.md) · [Source at line 19](../../../src/renderer/sql-worker.js#L19)

Callback supplied to row.reduce inside self.onmessage.

**Inputs** <code>n</code>, <code>v</code>

**Enclosing function** <code>self.onmessage</code>

**Calls** <code>String</code>

**Return expressions** <code>n+String(v).length</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
(n,v)=>n+String(v).length
~~~
