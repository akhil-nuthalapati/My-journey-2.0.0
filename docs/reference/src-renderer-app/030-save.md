# save

[Module](README.md) · [Source at line 118](../../../src/renderer/app.js#L118)

Persist the current workspace snapshot through the preload bridge and surface save failures.

**Inputs** No explicit parameters.

**Calls** <code>api.save(state).catch</code>, <code>api.save</code>

**Return expressions** <code>api.save(state).catch((e) =&gt; alert("Saving failed: " + e.message))</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function save() {
  return api.save(state).catch((e) => alert("Saving failed: " + e.message));
}
~~~
