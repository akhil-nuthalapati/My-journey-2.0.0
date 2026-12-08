# load

[Module](README.md) · [Source at line 8](../../../src/renderer/model-picker.js#L8)

Coordinates <code>select.replaceChildren</code>, <code>api.listModels</code>, <code>select.add</code>, <code>names.includes</code> inside bindPicker.

**Inputs** No explicit parameters.

**Enclosing function** <code>bindPicker</code>

**Calls** <code>select.replaceChildren</code>, <code>api.listModels</code>, <code>select.add</code>, <code>names.includes</code>

**Assignments** <code>select.disabled</code>, <code>refresh.disabled</code>, <code>status.textContent</code>, <code>select.value</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
async function load() {
    select.disabled=refresh.disabled=true;
    status.textContent='Checking local Ollama…';
    const choice=state.preferences.ollamaModel || '';
    select.replaceChildren(new Option('Automatic selection',''));
    try {
      const names=await api.listModels();
      for (const name of names) select.add(new Option(name,name));
      if(choice && !names.includes(choice)) select.add(new Option(choice+' (unavailable)',choice));
      select.value=choice;
      select.disabled=false;
      status.textContent=!names.length?'No models installed. Bundled solutions remain available.':choice && !names.includes(choice)?'Choose an available model before generating.':choice?'New drafts will use '+choice+'.':'Automatic uses '+(names.includes('qwen3.5:4b')?'qwen3.5:4b':names[0])+'.';
    } catch(err) {status.textContent=err.message;}
    finally {refresh.disabled=false;}
  }
~~~
