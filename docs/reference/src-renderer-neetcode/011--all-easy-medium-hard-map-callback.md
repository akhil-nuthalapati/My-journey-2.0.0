# ["All","Easy","Medium","Hard"].map callback

[Module](README.md) · [Source at line 22](../../../src/renderer/neetcode.js#L22)

Callback supplied to ["All","Easy","Medium","Hard"].map inside neetcodeView.

**Inputs** <code>s</code>

**Enclosing function** <code>neetcodeView</code>

**Return expressions** <code>'&lt;option '+(s===level?"selected":"")+'&gt;'+s+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
s=>'<option '+(s===level?"selected":"")+'>'+s+'</option>'
~~~
