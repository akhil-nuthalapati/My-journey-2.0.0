# units.flatMap callback

[Module](README.md) · [Source at line 56](../../../src/renderer/chapters.js#L56)

Callback supplied to units.flatMap inside Object.entries(inherited).map callback.

**Inputs** <code>i</code>

**Enclosing function** <code>Object.entries(inherited).map callback</code>

**Return expressions** <code>patterns[i].questions</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(i) => patterns[i].questions
~~~
