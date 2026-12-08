# chapters[0].concepts.filter callback

[Module](README.md) · [Source at line 60](../../../src/renderer/chapters.js#L60)

Callback supplied to chapters[0].concepts.filter.

**Inputs** <code>c</code>

**Calls** <code>c.startsWith</code>

**Return expressions** <code>c.startsWith("Binary search ·")</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(c) =>
  c.startsWith("Binary search ·")
~~~
