# guarded callback

[Module](README.md) · [Source at line 46](../../../src/main/study-services.cjs#L46)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>mapOf</code>, <code>Object.keys(v).every</code>, <code>Object.keys</code>

**Return expressions** <code>mapOf(v,r=&gt;object(r)&amp;&amp;text(r.title))&amp;&amp;Object.keys(v).every(http)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>mapOf(v,r=>object(r)&&text(r.title))&&Object.keys(v).every(http)
~~~
