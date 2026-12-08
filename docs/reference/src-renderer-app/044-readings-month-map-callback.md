# readings[month].map callback

[Module](README.md) · [Source at line 259](../../../src/renderer/app.js#L259)

Callback supplied to readings[month].map inside roadmap.

**Inputs** <code>name</code>

**Enclosing function** <code>roadmap</code>

**Calls** <code>button</code>

**Return expressions** <code>button(name, "subject", name)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(name) => button(name, "subject", name)
~~~
