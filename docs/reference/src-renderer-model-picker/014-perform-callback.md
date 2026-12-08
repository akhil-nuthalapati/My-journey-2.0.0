# perform callback

[Module](README.md) · [Source at line 48](../../../src/renderer/model-picker.js#L48)

Callback supplied to perform inside pull.onclick.

**Inputs** No explicit parameters.

**Enclosing function** <code>pull.onclick</code>

**Calls** <code>api.pullRecommended</code>

**Return expressions** <code>api.pullRecommended(recommended.name)</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>api.pullRecommended(recommended.name)
~~~
