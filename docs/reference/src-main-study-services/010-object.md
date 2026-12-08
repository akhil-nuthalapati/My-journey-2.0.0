# object

[Module](README.md) · [Source at line 34](../../../src/main/study-services.cjs#L34)

Produces <code>v!==null&amp;&amp;typeof v==="object"&amp;&amp;!Array.isArray(v)</code> inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>Array.isArray</code>

**Return expressions** <code>v!==null&amp;&amp;typeof v==="object"&amp;&amp;!Array.isArray(v)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>v!==null&&typeof v==="object"&&!Array.isArray(v)
~~~
