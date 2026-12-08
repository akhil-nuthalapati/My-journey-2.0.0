# api.onTutorText

[Module](README.md) · [Source at line 5](../../../src/main/preload.cjs#L5)

Implements api.onTutorText.

**Inputs** <code>fn</code>

**Calls** <code>ipcRenderer.on</code>

**Return expressions** <code>()=&gt;ipcRenderer.removeListener("tutor-text",listener)</code>

## Implementation

~~~javascript
fn => {const listener=(_,text)=>fn(text);ipcRenderer.on("tutor-text",listener);return ()=>ipcRenderer.removeListener("tutor-text",listener);}
~~~
