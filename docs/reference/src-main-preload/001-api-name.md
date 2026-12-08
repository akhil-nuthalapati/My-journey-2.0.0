# api[name]

[Module](README.md) · [Source at line 4](../../../src/main/preload.cjs#L4)

Implements api[name].

**Inputs** <code>...args</code>

**Calls** <code>ipcRenderer.invoke</code>

**Return expressions** <code>ipcRenderer.invoke(name, ...args)</code>

## Implementation

~~~javascript
(...args) => ipcRenderer.invoke(name, ...args)
~~~
