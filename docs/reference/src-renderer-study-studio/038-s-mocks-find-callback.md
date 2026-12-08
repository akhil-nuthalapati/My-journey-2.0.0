# s.mocks.find callback

[Module](README.md) · [Source at line 66](../../../src/renderer/study-studio.js#L66)

Callback supplied to s.mocks.find inside btn.onclick.

**Inputs** <code>x</code>

**Enclosing function** <code>btn.onclick</code>

**Return expressions** <code>x.id===btn.dataset.feedback</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
x=>x.id===btn.dataset.feedback
~~~
