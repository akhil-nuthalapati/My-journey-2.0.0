# state.tasks.find callback

[Module](README.md) · [Source at line 651](../../../src/renderer/app.js#L651)

Callback supplied to state.tasks.find inside $("dialog").onclose.

**Inputs** <code>t</code>

**Enclosing function** <code>$("dialog").onclose</code>

**Return expressions** <code>t.id === editId</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.id === editId
~~~
