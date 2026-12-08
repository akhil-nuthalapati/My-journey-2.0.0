# data.models.map(model => model.name).filter callback

[Module](README.md) · [Source at line 71](../../../src/main/solutions.cjs#L71)

Callback supplied to data.models.map(model => model.name).filter inside listModels.

**Inputs** <code>name</code>

**Enclosing function** <code>listModels</code>

**Return expressions** <code>typeof name === "string" &amp;&amp; name</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
name => typeof name === "string" && name
~~~
