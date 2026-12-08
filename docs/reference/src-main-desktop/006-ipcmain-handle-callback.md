# ipcMain.handle callback

[Module](README.md) · [Source at line 39](../../../src/main/desktop.cjs#L39)

Callback supplied to ipcMain.handle inside handle.

**Inputs** <code>event</code>, <code>...args</code>

**Enclosing function** <code>handle</code>

**Calls** <code>Error</code>, <code>fn</code>

**Return expressions** <code>fn(...args)</code>

**Explicit errors** <code>Error("Unauthorized frame")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(event, ...args) => {
    if (
      event.sender !== win.webContents ||
      event.senderFrame !== win.webContents.mainFrame
    )
      throw Error("Unauthorized frame");
    return fn(...args);
  }
~~~
