# app.on(window-all-closed) callback

[Module](README.md) · [Source at line 37](../../../src/main/desktop.cjs#L37)

Callback supplied to app.on for window-all-closed.

**Inputs** No explicit parameters.

**Calls** <code>app.quit</code>

**Return expressions** <code>app.quit()</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => app.quit()
~~~
