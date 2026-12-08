# wc.on(did-navigate) callback

[Module](README.md) · [Source at line 137](../../../src/main/desktop.cjs#L137)

Callback supplied to wc.on for did-navigate inside loadPage.

**Inputs** <code>_</code>, <code>url</code>

**Enclosing function** <code>loadPage</code>

**Calls** <code>win.webContents.send</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(_, url) => {
      if (view?.webContents === wc) win.webContents.send("address", url);
    }
~~~
