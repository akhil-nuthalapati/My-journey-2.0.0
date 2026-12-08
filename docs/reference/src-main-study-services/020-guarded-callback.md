# guarded callback

[Module](README.md) · [Source at line 45](../../../src/main/study-services.cjs#L45)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>mapOf</code>

**Return expressions** <code>mapOf(v,arr=&gt;list(arr,p=&gt;object(p)&amp;&amp;http(p.url)&amp;&amp;text(p.title)))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>mapOf(v,arr=>list(arr,p=>object(p)&&http(p.url)&&text(p.title)))
~~~
