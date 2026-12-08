# studyUnit

[Module](README.md) · [Source at line 72](../../../src/renderer/chapters.js#L72)

Produces <code>id &lt; 0 ? chapters[-id - 1] : id === 0 ? binaryUnit : patterns[id]</code>.

**Inputs** <code>id</code>

**Return expressions** <code>id &lt; 0 ? chapters[-id - 1] : id === 0 ? binaryUnit : patterns[id]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(id) =>
  id < 0 ? chapters[-id - 1] : id === 0 ? binaryUnit : patterns[id]
~~~
