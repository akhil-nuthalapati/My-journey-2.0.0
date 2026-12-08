# install.onclick

[Module](README.md) · [Source at line 46](../../../src/renderer/model-picker.js#L46)

Implements install.onclick in bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>perform</code>

**Return expressions** <code>perform(()=&gt;api.installOllama(),"Running the Windows installer…")</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>perform(()=>api.installOllama(),"Running the Windows installer…")
~~~
