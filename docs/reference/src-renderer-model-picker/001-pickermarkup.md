# pickerMarkup

[Module](README.md) · [Source at line 1](../../../src/renderer/model-picker.js#L1)

Produces <code>'&lt;section class="model-picker"&gt;&lt;label&gt;Answer generation model&lt;select data-model disabled&gt;&lt;/select&gt;&lt;/label&gt;&lt;button type=…</code>.

**Inputs** No explicit parameters.

**Return expressions** <code>'&lt;section class="model-picker"&gt;&lt;label&gt;Answer generation model&lt;select data-model disabled&gt;&lt;/select&gt;&lt;/label&gt;&lt;button type=…</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
function pickerMarkup() {
  return '<section class="model-picker"><label>Answer generation model<select data-model disabled></select></label><button type="button" data-refresh>Refresh models</button><small role="status"></small><details class="ollama-setup"><summary>Set up Ollama on this device</summary><p data-specs></p><p data-fit></p><div><button type="button" data-install hidden>Install Ollama for Windows</button> <button type="button" data-download hidden>Official download</button> <button type="button" data-pull hidden></button></div><p role="status" data-install-status></p></details></section>';
}
~~~
