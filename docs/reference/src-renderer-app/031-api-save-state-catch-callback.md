# api.save(state).catch callback

[Module](README.md) · [Source at line 119](../../../src/renderer/app.js#L119)

Callback supplied to api.save(state).catch inside save.

**Inputs** <code>e</code>

**Enclosing function** <code>save</code>

**Calls** <code>alert</code>

**Return expressions** <code>alert("Saving failed: " + e.message)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e) => alert("Saving failed: " + e.message)
~~~
