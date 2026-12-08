# guarded callback

[Module](README.md) · [Source at line 48](../../../src/main/study-services.cjs#L48)

Callback supplied to guarded inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>object</code>, <code>Number.isInteger</code>

**Return expressions** <code>object(v)&amp;&amp;Number.isInteger(v.item)&amp;&amp;object(v.records)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>object(v)&&Number.isInteger(v.item)&&object(v.records)
~~~
