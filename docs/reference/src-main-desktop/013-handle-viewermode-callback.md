# handle(viewerMode) callback

[Module](README.md) · [Source at line 99](../../../src/main/desktop.cjs#L99)

Enter native full screen for the viewer and restore the previous window state on exit.

**Inputs** <code>enabled</code>

**Calls** <code>win.isFullScreen</code>, <code>win.setFullScreen</code>

**Assignments** <code>viewerMode</code>, <code>wasFull</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(enabled) => {
  if (enabled === viewerMode) return;
  viewerMode = enabled;
  if (enabled) {
    wasFull = win.isFullScreen();
    win.setFullScreen(true);
  } else win.setFullScreen(wasFull);
}
~~~
