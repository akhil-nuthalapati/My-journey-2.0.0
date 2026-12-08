# escape

[Module](README.md) · [Source at line 25](../../../src/renderer/app.js#L25)

Produces <code>String(v).replace( /[&amp;&lt;&gt;"']/g, (c) =&gt; ({ "&amp;": "&amp;amp;", "&lt;": "&amp;lt;", "&gt;": "&amp;gt;", '"': "&amp;quot;", "'": "&amp;#39;" })[ c ], )</code>.

**Inputs** <code>v</code>

**Calls** <code>String(v).replace</code>, <code>String</code>

**Return expressions** <code>String(v).replace( /[&amp;&lt;&gt;"']/g, (c) =&gt; ({ "&amp;": "&amp;amp;", "&lt;": "&amp;lt;", "&gt;": "&amp;gt;", '"': "&amp;quot;", "'": "&amp;#39;" })[ c ], )</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(v) =>
  String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  )
~~~
