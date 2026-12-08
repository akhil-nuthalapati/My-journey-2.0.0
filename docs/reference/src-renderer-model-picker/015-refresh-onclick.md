# refresh.onclick

[Module](README.md) · [Source at line 49](../../../src/renderer/model-picker.js#L49)

Implements refresh.onclick in bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>load</code>, <code>inspect</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
()=>{load();if(setup.open)inspect();}
~~~
