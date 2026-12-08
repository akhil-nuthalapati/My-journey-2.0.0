# guarded callback

[Module](README.md) · [Source at line 47](../../../src/main/study-services.cjs#L47)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>mapOf</code>

**Return expressions** <code>mapOf(v,r=&gt;object(r)&amp;&amp;["sql","java","cpp"].includes(r.lang)&amp;&amp;mapOf(r.scripts,text))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>mapOf(v,r=>object(r)&&["sql","java","cpp"].includes(r.lang)&&mapOf(r.scripts,text))
~~~
