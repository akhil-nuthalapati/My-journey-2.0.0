# state.tasks.find callback

[Module](README.md) · [Source at line 694](../../../src/renderer/app.js#L694)

Callback supplied to state.tasks.find inside document.onclick.

**Inputs** <code>t</code>

**Enclosing function** <code>document.onclick</code>

**Return expressions** <code>t.id === v</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.id === v
~~~
