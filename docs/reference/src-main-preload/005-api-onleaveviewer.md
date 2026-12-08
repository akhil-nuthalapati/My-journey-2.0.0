# api.onLeaveViewer

[Module](README.md) · [Source at line 6](../../../src/main/preload.cjs#L6)

Implements api.onLeaveViewer.

**Inputs** <code>fn</code>

**Calls** <code>ipcRenderer.on</code>

**Return expressions** <code>ipcRenderer.on("leave-viewer",fn)</code>

## Implementation

~~~javascript
fn => ipcRenderer.on("leave-viewer",fn)
~~~
