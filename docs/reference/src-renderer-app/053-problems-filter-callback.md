# problems.filter callback

[Module](README.md) · [Source at line 288](../../../src/renderer/app.js#L288)

Callback supplied to problems.filter inside chapters
          .map callback.

**Inputs** <code>p</code>

**Enclosing function** <code>chapters
          .map callback</code>

**Return expressions** <code>state.reviewed[p.url]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(p) => state.reviewed[p.url]
~~~
