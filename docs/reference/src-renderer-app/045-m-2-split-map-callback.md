# m[2] .split("&#124;") .map callback

[Module](README.md) · [Source at line 263](../../../src/renderer/app.js#L263)

Callback supplied to m[2]
          .split("|")
          .map inside roadmap.

**Inputs** <code>t</code>

**Enclosing function** <code>roadmap</code>

**Calls** <code>button</code>

**Return expressions** <code>button(t + " +", "topic", t)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(t) => button(t + " +", "topic", t)
~~~
