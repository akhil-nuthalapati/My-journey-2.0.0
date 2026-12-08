# perform

[Module](README.md) · [Source at line 38](../../../src/renderer/model-picker.js#L38)

Coordinates <code>action</code>, <code>load</code>, <code>inspect</code> inside bindPicker.

**Inputs** <code>action</code>, <code>working</code>

**Enclosing function** <code>bindPicker</code>

**Calls** <code>action</code>, <code>load</code>, <code>inspect</code>

**Assignments** <code>install.disabled</code>, <code>pull.disabled</code>, <code>message.textContent</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
async function perform(action,working){
    install.disabled=pull.disabled=true;
    message.textContent=working;
    try{message.textContent=await action();await load();await inspect();}
    catch(err){message.textContent=err.message;}
    finally{install.disabled=pull.disabled=false;}
  }
~~~
