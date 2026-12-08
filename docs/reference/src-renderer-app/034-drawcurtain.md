# drawCurtain

[Module](README.md) · [Source at line 139](../../../src/renderer/app.js#L139)

Trigger a subject transition only when motion preferences permit it.

**Inputs** No explicit parameters.

**Calls** <code>matchMedia</code>, <code>$</code>, <code>cloth.classList.remove</code>, <code>cloth.classList.add</code>

**Return expressions** <code>false</code>, <code>true</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function drawCurtain() {
  if (
    !state.preferences.motion ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return false;
  const cloth = $("#curtain");
  cloth.classList.remove("playing");
  void cloth.offsetWidth;
  cloth.classList.add("playing");
  return true;
}
~~~
