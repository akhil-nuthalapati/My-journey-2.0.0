# app.whenReady().then callback

[Module](README.md) · [Source at line 15](../../../src/main/desktop.cjs#L15)

Callback supplied to app.whenReady().then.

**Inputs** No explicit parameters.

**Calls** <code>path.join</code>, <code>app.getPath</code>, <code>db.exec</code>, <code>win.webContents.on</code>, <code>win.webContents.setWindowOpenHandler</code>, <code>win.loadFile</code>

**Assignments** <code>db</code>, <code>win</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
    db = new DatabaseSync(path.join(app.getPath("userData"), "journey.sqlite"));
    db.exec(
      "CREATE TABLE IF NOT EXISTS workspace (id INTEGER PRIMARY KEY, data TEXT NOT NULL)",
    );
    win = new BrowserWindow({
      width: 1380,
      icon: path.join(__dirname, "../../dist/journey.png"),
      height: 900,
      minWidth: 880,
      minHeight: 620,
      autoHideMenuBar: true,
      backgroundColor: "#f9faf6",
      webPreferences: {
        preload: path.join(__dirname, "preload.cjs"),
        sandbox: true,
      },
    });
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.loadFile(path.join(__dirname, "../../dist/index.html"));
  }
~~~
