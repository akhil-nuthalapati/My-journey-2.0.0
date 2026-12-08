# handle

[Module](README.md) · [Source at line 38](../../../src/main/desktop.cjs#L38)

Register a main-process handler that accepts calls from the application window’s main frame.

**Inputs** <code>name</code>, <code>fn</code>

**Calls** <code>ipcMain.handle</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function handle(name, fn) {
  ipcMain.handle(name, (event, ...args) => {
    if (
      event.sender !== win.webContents ||
      event.senderFrame !== win.webContents.mainFrame
    )
      throw Error("Unauthorized frame");
    return fn(...args);
  });
}
~~~
