# bounds

[Module](README.md) · [Source at line 394](../../../src/renderer/app.js#L394)

Convert the active embedded-browser placeholder to integer native view coordinates.

**Inputs** No explicit parameters.

**Calls** <code>($("#platform-frame") &#124;&#124; $("#web")).getBoundingClientRect</code>, <code>$</code>, <code>Math.round</code>

**Return expressions** <code>{ x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height), }</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function bounds() {
  const b = ($("#platform-frame") || $("#web")).getBoundingClientRect();
  return {
    x: Math.round(b.x),
    y: Math.round(b.y),
    width: Math.round(b.width),
    height: Math.round(b.height),
  };
}
~~~
