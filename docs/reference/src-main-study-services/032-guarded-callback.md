# guarded callback

[Module](README.md) · [Source at line 51](../../../src/main/study-services.cjs#L51)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>list</code>

**Return expressions** <code>list(v,r=&gt;item(r)&amp;&amp;text(r.title)&amp;&amp;text(r.tag)&amp;&amp;text(r.text)&amp;&amp;text(r.route))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>list(v,r=>item(r)&&text(r.title)&&text(r.tag)&&text(r.text)&&text(r.route))
~~~
