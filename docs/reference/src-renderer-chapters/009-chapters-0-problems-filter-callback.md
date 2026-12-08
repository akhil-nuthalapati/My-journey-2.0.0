# chapters[0].problems.filter callback

[Module](README.md) · [Source at line 68](../../../src/renderer/chapters.js#L68)

Callback supplied to chapters[0].problems.filter.

**Inputs** <code>p</code>

**Calls** <code>binaryLabels.includes</code>

**Return expressions** <code>binaryLabels.includes(p.concept)</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(p) => binaryLabels.includes(p.concept)
~~~
