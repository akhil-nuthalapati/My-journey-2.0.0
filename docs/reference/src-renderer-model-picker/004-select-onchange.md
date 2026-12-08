# select.onchange

[Module](README.md) · [Source at line 23](../../../src/renderer/model-picker.js#L23)

Implements select.onchange in bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>save</code>, <code>load</code>

**Assignments** <code>state.preferences.ollamaModel</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>{state.preferences.ollamaModel=select.value;save();load();}
~~~
