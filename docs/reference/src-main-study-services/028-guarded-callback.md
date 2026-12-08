# guarded callback

[Module](README.md) · [Source at line 49](../../../src/main/study-services.cjs#L49)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>mapOf</code>, <code>Object.keys(v).every</code>, <code>Object.keys</code>

**Return expressions** <code>mapOf(v,r=&gt;object(r)&amp;&amp;text(r.title)&amp;&amp;text(r.due)&amp;&amp;text(r.rating))&amp;&amp;Object.keys(v).every(http)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>mapOf(v,r=>object(r)&&text(r.title)&&text(r.due)&&text(r.rating))&&Object.keys(v).every(http)
~~~
