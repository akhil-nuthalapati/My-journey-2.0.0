# total.filter callback

[Module](README.md) · [Source at line 88](../../../src/renderer/study.js#L88)

Callback supplied to total.filter inside meter.

**Inputs** <code>p</code>

**Enclosing function** <code>meter</code>

**Return expressions** <code>state.reviewed[p.url]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(p) => state.reviewed[p.url]
~~~
