# btn.onclick

[Module](README.md) · [Source at line 68](../../../src/renderer/study-studio.js#L68)

Implements btn.onclick in b.querySelectorAll("[data-route]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>b.querySelectorAll("[data-route]").forEach callback</code>

**Calls** <code>nav</code>

**Return expressions** <code>nav(btn.dataset.route)</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>nav(btn.dataset.route)
~~~
