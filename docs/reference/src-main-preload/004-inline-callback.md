# inline callback

[Module](README.md) · [Source at line 5](../../../src/main/preload.cjs#L5)

Produces <code>ipcRenderer.removeListener("tutor-text",listener)</code> inside api.onTutorText.

**Inputs** No explicit parameters.

**Enclosing function** <code>api.onTutorText</code>

**Calls** <code>ipcRenderer.removeListener</code>

**Return expressions** <code>ipcRenderer.removeListener("tutor-text",listener)</code>

## Implementation

~~~javascript
()=>ipcRenderer.removeListener("tutor-text",listener)
~~~
