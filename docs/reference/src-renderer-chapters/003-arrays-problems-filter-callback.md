# arrays.problems.filter callback

[Module](README.md) · [Source at line 35](../../../src/renderer/chapters.js#L35)

Callback supplied to arrays.problems.filter inside Object.entries(inherited).map callback.

**Inputs** <code>p</code>

**Enclosing function** <code>Object.entries(inherited).map callback</code>

**Return expressions** <code>p.concept === label</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(p) => p.concept === label
~~~
