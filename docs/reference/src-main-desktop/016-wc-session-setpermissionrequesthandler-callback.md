# wc.session.setPermissionRequestHandler callback

[Module](README.md) · [Source at line 127](../../../src/main/desktop.cjs#L127)

Callback supplied to wc.session.setPermissionRequestHandler inside loadPage.

**Inputs** <code>w</code>, <code>p</code>, <code>cb</code>

**Enclosing function** <code>loadPage</code>

**Calls** <code>cb</code>

**Return expressions** <code>cb(false)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(w, p, cb) => cb(false)
~~~
