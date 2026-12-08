# b.querySelectorAll("[data-route]").forEach callback

[Module](README.md) · [Source at line 68](../../../src/renderer/study-studio.js#L68)

Callback supplied to b.querySelectorAll("[data-route]").forEach inside draw.

**Inputs** <code>btn</code>

**Enclosing function** <code>draw</code>

**Assignments** <code>btn.onclick</code>

**Return expressions** <code>btn.onclick=()=&gt;nav(btn.dataset.route)</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
btn=>btn.onclick=()=>nav(btn.dataset.route)
~~~
