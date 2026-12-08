# wc.setWindowOpenHandler callback

[Module](README.md) · [Source at line 129](../../../src/main/desktop.cjs#L129)

Callback supplied to wc.setWindowOpenHandler inside loadPage.

**Inputs** <code>{ url }</code>

**Enclosing function** <code>loadPage</code>

**Calls** <code>allowed</code>, <code>wc.loadURL(url).catch</code>, <code>wc.loadURL</code>

**Return expressions** <code>{ action: "deny" }</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
({ url }) => {
      if (allowed(url)) wc.loadURL(url).catch(() => {});
      return { action: "deny" };
    }
~~~
