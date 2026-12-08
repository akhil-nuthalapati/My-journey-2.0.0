# Object.keys(state).forEach callback

[Module](README.md) · [Source at line 605](../../../src/renderer/app.js#L605)

Callback supplied to Object.keys(state).forEach inside btn.onclick.

**Inputs** <code>k</code>

**Enclosing function** <code>btn.onclick</code>

**Return expressions** <code>delete state[k]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
k=>delete state[k]
~~~
