# Object.values(state.customLinks) .flat() .find callback

[Module](README.md) · [Source at line 9](../../../src/renderer/solution-page.js#L9)

Callback supplied to Object.values(state.customLinks)
    .flat()
    .find inside showSolution.

**Inputs** <code>p</code>

**Enclosing function** <code>showSolution</code>

**Return expressions** <code>p.url === url</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(p) => p.url === url
~~~
