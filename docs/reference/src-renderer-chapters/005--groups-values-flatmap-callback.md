# [...groups.values()].flatMap callback

[Module](README.md) · [Source at line 53](../../../src/renderer/chapters.js#L53)

Callback supplied to [...groups.values()].flatMap inside Object.entries(inherited).map callback.

**Inputs** <code>v</code>

**Enclosing function** <code>Object.entries(inherited).map callback</code>

**Calls** <code>v.values</code>

**Return expressions** <code>[...v.values()]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(v) => [...v.values()]
~~~
