# links.some callback

[Module](README.md) · [Source at line 921](../../../src/renderer/app.js#L921)

Callback supplied to links.some inside $("#course").onsubmit.

**Inputs** <code>p</code>

**Enclosing function** <code>$("#course").onsubmit</code>

**Return expressions** <code>p.url === url.href</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(p) => p.url === url.href
~~~
