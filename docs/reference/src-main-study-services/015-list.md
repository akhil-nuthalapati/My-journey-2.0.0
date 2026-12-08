# list

[Module](README.md) · [Source at line 39](../../../src/main/study-services.cjs#L39)

Produces <code>Array.isArray(v)&amp;&amp;v.every(fn)</code> inside handle(readBackup) callback.

**Inputs** <code>v</code>, <code>fn</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>Array.isArray</code>, <code>v.every</code>

**Return expressions** <code>Array.isArray(v)&amp;&amp;v.every(fn)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
(v,fn)=>Array.isArray(v)&&v.every(fn)
~~~
