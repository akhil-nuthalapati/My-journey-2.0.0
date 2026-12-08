# mapOf

[Module](README.md) · [Source at line 37](../../../src/main/study-services.cjs#L37)

Produces <code>object(v)&amp;&amp;Object.values(v).every(fn)</code> inside handle(readBackup) callback.

**Inputs** <code>v</code>, <code>fn</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>object</code>, <code>Object.values(v).every</code>, <code>Object.values</code>

**Return expressions** <code>object(v)&amp;&amp;Object.values(v).every(fn)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
(v,fn)=>object(v)&&Object.values(v).every(fn)
~~~
