# runs.reduce callback

[Module](README.md) · [Source at line 44](../../../src/renderer/neetcode.js#L44)

Callback supplied to runs.reduce inside Object.entries(evidence).map callback.

**Inputs** <code>n</code>, <code>r</code>

**Enclosing function** <code>Object.entries(evidence).map callback</code>

**Return expressions** <code>n+r.passed</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
(n,r)=>n+r.passed
~~~
