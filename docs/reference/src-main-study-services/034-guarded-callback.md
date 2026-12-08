# guarded callback

[Module](README.md) · [Source at line 52](../../../src/main/study-services.cjs#L52)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>list</code>

**Return expressions** <code>list(v,r=&gt;item(r)&amp;&amp;text(r.title)&amp;&amp;list(r.messages,m=&gt;object(m)&amp;&amp;text(m.content)&amp;&amp;["user","assistant"].includes(m.role)))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>list(v,r=>item(r)&&text(r.title)&&list(r.messages,m=>object(m)&&text(m.content)&&["user","assistant"].includes(m.role)))
~~~
