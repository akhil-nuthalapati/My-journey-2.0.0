# guarded callback

[Module](README.md) · [Source at line 54](../../../src/main/study-services.cjs#L54)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>list</code>

**Return expressions** <code>list(v,r=&gt;item(r)&amp;&amp;text(r.title)&amp;&amp;text(r.evidence)&amp;&amp;(!r.artifact&amp;#124;&amp;#124;text(r.artifact.name)&amp;&amp;(!r.artifact.image&amp;#…</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>list(v,r=>item(r)&&text(r.title)&&text(r.evidence)&&(!r.artifact||text(r.artifact.name)&&(!r.artifact.image||/^data:image\/(?:png|jpeg);base64,/.test(r.artifact.image))))
~~~
