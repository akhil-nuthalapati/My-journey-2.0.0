# handle(browserAction) callback

[Module](README.md) · [Source at line 151](../../../src/main/desktop.cjs#L151)

Hide, show, resize, navigate or reload the currently attached native browser view.

**Inputs** <code>action</code>, <code>bounds</code>

**Calls** <code>win.contentView.removeChildView</code>, <code>win.contentView.addChildView</code>, <code>view.setBounds</code>, <code>wc.navigationHistory.canGoBack</code>, <code>wc.navigationHistory.goBack</code>, <code>wc.navigationHistory.canGoForward</code>, <code>wc.navigationHistory.goForward</code>, <code>wc.reload</code>

**Assignments** <code>view</code>, <code>action</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(action, bounds) => {
  if (action === "research" && views.research) {
    if (view) win.contentView.removeChildView(view);
    view = views.research;
    action = "show";
  }
  if (!view) return;
  const wc = view.webContents;
  if (action === "hide") win.contentView.removeChildView(view);
  if (action === "show") {
    win.contentView.addChildView(view);
    view.setBounds(bounds);
  }
  if (action === "resize") view.setBounds(bounds);
  if (action === "back" && wc.navigationHistory.canGoBack())
    wc.navigationHistory.goBack();
  if (action === "forward" && wc.navigationHistory.canGoForward())
    wc.navigationHistory.goForward();
  if (action === "reload") wc.reload();
}
~~~
