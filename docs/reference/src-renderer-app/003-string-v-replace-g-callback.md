# String(v).replace(/[&<>"']/g) callback

[Module](README.md) · [Source at line 28](../../../src/renderer/app.js#L28)

Callback supplied to String(v).replace for /[&<>"']/g inside escape.

**Inputs** <code>c</code>

**Enclosing function** <code>escape</code>

**Return expressions** <code>({ "&amp;": "&amp;amp;", "&lt;": "&amp;lt;", "&gt;": "&amp;gt;", '"': "&amp;quot;", "'": "&amp;#39;" })[ c ]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]
~~~
