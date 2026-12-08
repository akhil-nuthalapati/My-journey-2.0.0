# stmt.get().map callback

[Module](README.md) · [Source at line 18](../../../src/renderer/sql-worker.js#L18)

Callback supplied to stmt.get().map inside self.onmessage.

**Inputs** <code>v</code>

**Enclosing function** <code>self.onmessage</code>

**Return expressions** <code>v instanceof Uint8Array?"[binary]":v</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
v=>v instanceof Uint8Array?"[binary]":v
~~~
