# mapOf callback

[Module](README.md) · [Source at line 47](../../../src/main/study-services.cjs#L47)

Callback supplied to mapOf inside guarded callback.

**Inputs** <code>r</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>object</code>, <code>["sql","java","cpp"].includes</code>, <code>mapOf</code>

**Return expressions** <code>object(r)&amp;&amp;["sql","java","cpp"].includes(r.lang)&amp;&amp;mapOf(r.scripts,text)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>object(r)&&["sql","java","cpp"].includes(r.lang)&&mapOf(r.scripts,text)
~~~
