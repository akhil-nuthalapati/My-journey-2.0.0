# guarded

[Module](README.md) · [Source at line 36](../../../src/main/study-services.cjs#L36)

Produces <code>v===undefined&amp;#124;&amp;#124;fn(v)</code> inside handle(readBackup) callback.

**Inputs** <code>v</code>, <code>fn</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>fn</code>

**Return expressions** <code>v===undefined&amp;#124;&amp;#124;fn(v)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
(v,fn)=>v===undefined||fn(v)
~~~
