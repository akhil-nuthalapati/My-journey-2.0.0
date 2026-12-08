# guarded callback

[Module](README.md) · [Source at line 50](../../../src/main/study-services.cjs#L50)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>mapOf</code>

**Return expressions** <code>mapOf(v,r=&gt;object(r)&amp;&amp;text(r.title)&amp;&amp;text(r.level))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>mapOf(v,r=>object(r)&&text(r.title)&&text(r.level))
~~~
