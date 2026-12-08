# list callback

[Module](README.md) · [Source at line 52](../../../src/main/study-services.cjs#L52)

Callback supplied to list inside list callback.

**Inputs** <code>m</code>

**Enclosing function** <code>list callback</code>

**Calls** <code>object</code>, <code>text</code>, <code>["user","assistant"].includes</code>

**Return expressions** <code>object(m)&amp;&amp;text(m.content)&amp;&amp;["user","assistant"].includes(m.role)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
m=>object(m)&&text(m.content)&&["user","assistant"].includes(m.role)
~~~
