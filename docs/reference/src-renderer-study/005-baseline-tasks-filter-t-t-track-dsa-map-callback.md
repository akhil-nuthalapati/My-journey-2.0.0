# baseline.tasks.filter((t) => t.track === "DSA").map callback

[Module](README.md) · [Source at line 46](../../../src/renderer/study.js#L46)

Callback supplied to baseline.tasks.filter((t) => t.track === "DSA").map inside upgrade.

**Inputs** <code>t</code>

**Enclosing function** <code>upgrade</code>

**Return expressions** <code>[t.date, t]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(t) => [t.date, t]
~~~
