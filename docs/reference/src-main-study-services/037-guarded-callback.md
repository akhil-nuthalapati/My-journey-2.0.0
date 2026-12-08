# guarded callback

[Module](README.md) · [Source at line 53](../../../src/main/study-services.cjs#L53)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>list</code>

**Return expressions** <code>list(v,r=&gt;item(r)&amp;&amp;Number.isInteger(r.exercise)&amp;&amp;Array.isArray(r.answers)&amp;&amp;text(r.role))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>list(v,r=>item(r)&&Number.isInteger(r.exercise)&&Array.isArray(r.answers)&&text(r.role))
~~~
