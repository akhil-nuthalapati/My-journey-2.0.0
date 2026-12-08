# win.webContents.setWindowOpenHandler callback

[Module](README.md) · [Source at line 34](../../../src/main/desktop.cjs#L34)

Callback supplied to win.webContents.setWindowOpenHandler inside app.whenReady().then callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>app.whenReady().then callback</code>

**Return expressions** <code>{ action: "deny" }</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => ({ action: "deny" })
~~~
