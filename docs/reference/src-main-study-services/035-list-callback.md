# list callback

[Module](README.md) · [Source at line 52](../../../src/main/study-services.cjs#L52)

Callback supplied to list inside guarded callback.

**Inputs** <code>r</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>item</code>, <code>text</code>, <code>list</code>

**Return expressions** <code>item(r)&amp;&amp;text(r.title)&amp;&amp;list(r.messages,m=&gt;object(m)&amp;&amp;text(m.content)&amp;&amp;["user","assistant"].includes(m.role))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>item(r)&&text(r.title)&&list(r.messages,m=>object(m)&&text(m.content)&&["user","assistant"].includes(m.role))
~~~
