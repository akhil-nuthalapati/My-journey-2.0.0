# ipcRenderer.on(address) callback

[Module](README.md) · [Source at line 7](../../../src/main/preload.cjs#L7)

Callback supplied to ipcRenderer.on for address inside api.onAddress.

**Inputs** <code>_</code>, <code>url</code>

**Enclosing function** <code>api.onAddress</code>

**Calls** <code>fn</code>

**Return expressions** <code>fn(url)</code>

## Implementation

~~~javascript
(_, url) => fn(url)
~~~
