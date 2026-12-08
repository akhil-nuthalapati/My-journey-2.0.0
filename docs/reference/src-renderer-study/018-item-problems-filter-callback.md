# item.problems.filter callback

[Module](README.md) · [Source at line 126](../../../src/renderer/study.js#L126)

Callback supplied to item.problems.filter inside names
      .map callback.

**Inputs** <code>p</code>

**Enclosing function** <code>names
      .map callback</code>

**Return expressions** <code>p.concept === name &amp;&amp; state.reviewed[p.url]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(p) => p.concept === name && state.reviewed[p.url]
~~~
