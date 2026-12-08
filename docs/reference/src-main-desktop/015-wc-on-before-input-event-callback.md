# wc.on(before-input-event) callback

[Module](README.md) · [Source at line 121](../../../src/main/desktop.cjs#L121)

Callback supplied to wc.on for before-input-event inside loadPage.

**Inputs** <code>event</code>, <code>input</code>

**Enclosing function** <code>loadPage</code>

**Calls** <code>event.preventDefault</code>, <code>win.webContents.send</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(event, input) => {
      if (viewerMode && input.type === "keyDown" && input.key === "Escape") {
        event.preventDefault();
        win.webContents.send("leave-viewer");
      }
    }
~~~
