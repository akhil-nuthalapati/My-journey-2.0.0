# chapters.map callback

[Module](README.md) · [Source at line 515](../../../src/renderer/app.js#L515)

Callback supplied to chapters.map inside render.

**Inputs** <code>c</code>, <code>i</code>

**Enclosing function** <code>render</code>

**Calls** <code>button</code>

**Return expressions** <code>button(c.name,"pattern",-i-1)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(c,i)=>button(c.name,"pattern",-i-1)
~~~
