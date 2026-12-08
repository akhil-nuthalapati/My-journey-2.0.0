# api.onAddress

[Module](README.md) · [Source at line 7](../../../src/main/preload.cjs#L7)

Implements api.onAddress.

**Inputs** <code>fn</code>

**Calls** <code>ipcRenderer.on</code>

**Return expressions** <code>ipcRenderer.on("address", (_, url) =&gt; fn(url))</code>

## Implementation

~~~javascript
(fn) => ipcRenderer.on("address", (_, url) => fn(url))
~~~
