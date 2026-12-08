# list callback

[Module](README.md) · [Source at line 53](../../../src/main/study-services.cjs#L53)

Callback supplied to list inside guarded callback.

**Inputs** <code>r</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>item</code>, <code>Number.isInteger</code>, <code>Array.isArray</code>, <code>text</code>

**Return expressions** <code>item(r)&amp;&amp;Number.isInteger(r.exercise)&amp;&amp;Array.isArray(r.answers)&amp;&amp;text(r.role)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>item(r)&&Number.isInteger(r.exercise)&&Array.isArray(r.answers)&&text(r.role)
~~~
