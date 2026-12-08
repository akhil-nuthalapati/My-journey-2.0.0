# pull.onclick

[Module](README.md) · [Source at line 48](../../../src/renderer/model-picker.js#L48)

Implements pull.onclick in bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>perform</code>

**Return expressions** <code>perform(()=&gt;api.pullRecommended(recommended.name),"Downloading through local Ollama…")</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>perform(()=>api.pullRecommended(recommended.name),"Downloading through local Ollama…")
~~~
