# loadPage

[Module](README.md) · [Source at line 107](../../../src/main/desktop.cjs#L107)

Create or reuse an isolated web view and navigate it to the requested URL.

**Inputs** <code>url</code>, <code>bounds</code>, <code>kind = "research"</code>

**Calls** <code>allowed</code>, <code>Error</code>, <code>win.contentView.removeChildView</code>, <code>wc.on</code>, <code>wc.session.setPermissionRequestHandler</code>, <code>wc.session.on</code>, <code>wc.setWindowOpenHandler</code>, <code>win.contentView.addChildView</code>, <code>view.setBounds</code>, <code>view.webContents.loadURL</code>

**Assignments** <code>view</code>, <code>views[kind]</code>

**Explicit errors** <code>Error("Enter an HTTP or HTTPS address")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async function loadPage(url, bounds, kind = "research") {
  if (!allowed(url)) throw Error("Enter an HTTP or HTTPS address");
  if (view && view !== views[kind]) win.contentView.removeChildView(view);
  view = views[kind];
  if (!view) {
    view = views[kind] = new WebContentsView({
      webPreferences: {
        partition: "research",
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    const wc = view.webContents;
    wc.on("before-input-event", (event, input) => {
      if (viewerMode && input.type === "keyDown" && input.key === "Escape") {
        event.preventDefault();
        win.webContents.send("leave-viewer");
      }
    });
    wc.session.setPermissionRequestHandler((w, p, cb) => cb(false));
    wc.session.on("will-download", (e) => e.preventDefault());
    wc.setWindowOpenHandler(({ url }) => {
      if (allowed(url)) wc.loadURL(url).catch(() => {});
      return { action: "deny" };
    });
    for (const ev of ["will-navigate", "will-redirect"])
      wc.on(ev, (e, url) => {
        if (!allowed(url)) e.preventDefault();
      });
    wc.on("did-navigate", (_, url) => {
      if (view?.webContents === wc) win.webContents.send("address", url);
    });
  }
  if (bounds) {
    win.contentView.addChildView(view);
    view.setBounds(bounds);
  } else {
    win.contentView.removeChildView(view);
  }
  await view.webContents.loadURL(url);
}
~~~
