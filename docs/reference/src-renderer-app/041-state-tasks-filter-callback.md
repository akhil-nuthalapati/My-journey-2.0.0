# state.tasks.filter callback

[Module](README.md) · [Source at line 218](../../../src/renderer/app.js#L218)

Callback supplied to state.tasks.filter inside roadmap.

**Inputs** <code>t</code>

**Enclosing function** <code>roadmap</code>

**Return expressions** <code>t.date &gt;= start &amp;&amp; t.date &lt; end</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => t.date >= start && t.date < end
~~~
