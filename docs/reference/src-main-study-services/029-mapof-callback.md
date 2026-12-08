# mapOf callback

[Module](README.md) · [Source at line 49](../../../src/main/study-services.cjs#L49)

Callback supplied to mapOf inside guarded callback.

**Inputs** <code>r</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>object</code>, <code>text</code>

**Return expressions** <code>object(r)&amp;&amp;text(r.title)&amp;&amp;text(r.due)&amp;&amp;text(r.rating)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>object(r)&&text(r.title)&&text(r.due)&&text(r.rating)
~~~
