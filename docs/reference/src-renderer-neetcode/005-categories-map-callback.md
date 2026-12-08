# categories.map callback

[Module](README.md) · [Source at line 13](../../../src/renderer/neetcode.js#L13)

Callback supplied to categories.map inside neetcodeView.

**Inputs** <code>c</code>

**Enclosing function** <code>neetcodeView</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;option '+(c===category?'selected':'')+'&gt;'+escape(c)+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
c=>'<option '+(c===category?'selected':'')+'>'+escape(c)+'</option>'
~~~
