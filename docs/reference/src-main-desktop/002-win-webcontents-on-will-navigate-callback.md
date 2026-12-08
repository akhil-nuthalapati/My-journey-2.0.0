# win.webContents.on(will-navigate) callback

[Module](README.md) · [Source at line 33](../../../src/main/desktop.cjs#L33)

Callback supplied to win.webContents.on for will-navigate inside app.whenReady().then callback.

**Inputs** <code>e</code>

**Enclosing function** <code>app.whenReady().then callback</code>

**Calls** <code>e.preventDefault</code>

**Return expressions** <code>e.preventDefault()</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e) => e.preventDefault()
~~~
