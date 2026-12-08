# tabs.map callback

[Module](README.md) · [Source at line 73](../../../src/renderer/app.js#L73)

Callback supplied to tabs.map inside sectionNav.

**Inputs** <code>[label,route]</code>

**Enclosing function** <code>sectionNav</code>

**Calls** <code>button</code>

**Return expressions** <code>button(label,"nav",route,route===current?"active":"")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([label,route])=>button(label,"nav",route,route===current?"active":"")
~~~
