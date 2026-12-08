# Object.keys(platforms).map callback

[Module](README.md) · [Source at line 7](../../../src/renderer/platforms.js#L7)

Callback supplied to Object.keys(platforms).map inside platformHome.

**Inputs** <code>p</code>

**Enclosing function** <code>platformHome</code>

**Calls** <code>button</code>

**Return expressions** <code>button(p,"platform",p)</code>

[See this feature in the running application](../../images/platforms.png)

## Implementation

~~~javascript
p=>button(p,"platform",p)
~~~
