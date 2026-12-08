# reader.onload

[Module](README.md) · [Source at line 44](../../../src/renderer/study-studio.js#L44)

Implements reader.onload in inline callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>inline callback</code>

**Calls** <code>resolve</code>

**Return expressions** <code>resolve(reader.result)</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>resolve(reader.result)
~~~
