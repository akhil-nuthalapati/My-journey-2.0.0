# list callback

[Module](README.md) · [Source at line 51](../../../src/main/study-services.cjs#L51)

Callback supplied to list inside guarded callback.

**Inputs** <code>r</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>item</code>, <code>text</code>

**Return expressions** <code>item(r)&amp;&amp;text(r.title)&amp;&amp;text(r.tag)&amp;&amp;text(r.text)&amp;&amp;text(r.route)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>item(r)&&text(r.title)&&text(r.tag)&&text(r.text)&&text(r.route)
~~~
