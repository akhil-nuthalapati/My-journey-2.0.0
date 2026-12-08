# categories.filter callback

[Module](README.md) · [Source at line 14](../../../src/renderer/neetcode.js#L14)

Callback supplied to categories.filter inside neetcodeView.

**Inputs** <code>c</code>

**Enclosing function** <code>neetcodeView</code>

**Return expressions** <code>!category&amp;#124;&amp;#124;category===c</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
c=>!category||category===c
~~~
