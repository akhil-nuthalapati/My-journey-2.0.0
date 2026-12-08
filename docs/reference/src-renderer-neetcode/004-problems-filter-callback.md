# problems.filter callback

[Module](README.md) · [Source at line 12](../../../src/renderer/neetcode.js#L12)

Callback supplied to problems.filter inside neetcodeView.

**Inputs** <code>p</code>

**Enclosing function** <code>neetcodeView</code>

**Calls** <code>address</code>

**Return expressions** <code>state.reviewed[address(p)]</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
p=>state.reviewed[address(p)]
~~~
