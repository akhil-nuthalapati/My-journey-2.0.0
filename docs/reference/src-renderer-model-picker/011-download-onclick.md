# download.onclick

[Module](README.md) · [Source at line 47](../../../src/renderer/model-picker.js#L47)

Implements download.onclick in bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>api.ollamaDownloadPage().catch</code>, <code>api.ollamaDownloadPage</code>

**Return expressions** <code>api.ollamaDownloadPage().catch(err=&gt;message.textContent=err.message)</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>api.ollamaDownloadPage().catch(err=>message.textContent=err.message)
~~~
