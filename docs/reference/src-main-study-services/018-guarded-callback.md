# guarded callback

[Module](README.md) · [Source at line 44](../../../src/main/study-services.cjs#L44)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>mapOf</code>

**Return expressions** <code>mapOf(v,x=&gt;typeof x==="boolean")</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>mapOf(v,x=>typeof x==="boolean")
~~~
