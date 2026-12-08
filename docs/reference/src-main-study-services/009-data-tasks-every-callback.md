# data.tasks.every callback

[Module](README.md) · [Source at line 32](../../../src/main/study-services.cjs#L32)

Callback supplied to data.tasks.every inside handle(readBackup) callback.

**Inputs** <code>t</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>Number.isFinite</code>, <code>/^\d{4}-\d{2}-\d{2}$/.test</code>

**Return expressions** <code>typeof t?.id==="string"&amp;&amp;typeof t.title==="string"&amp;&amp;typeof t.track==="string"&amp;&amp;typeof t.done==="boolean"&amp;&amp;Number.isFini…</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
t=>typeof t?.id==="string"&&typeof t.title==="string"&&typeof t.track==="string"&&typeof t.done==="boolean"&&Number.isFinite(t.min)&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)
~~~
