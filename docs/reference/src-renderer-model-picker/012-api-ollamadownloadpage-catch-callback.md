# api.ollamaDownloadPage().catch callback

[Module](README.md) · [Source at line 47](../../../src/renderer/model-picker.js#L47)

Callback supplied to api.ollamaDownloadPage().catch inside download.onclick.

**Inputs** <code>err</code>

**Enclosing function** <code>download.onclick</code>

**Assignments** <code>message.textContent</code>

**Return expressions** <code>message.textContent=err.message</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
err=>message.textContent=err.message
~~~
