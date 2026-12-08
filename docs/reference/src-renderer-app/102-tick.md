# tick

[Module](README.md) · [Source at line 679](../../../src/renderer/app.js#L679)

Display the time remaining until the active focus session ends.

**Inputs** No explicit parameters.

**Calls** <code>$</code>, <code>Math.max</code>, <code>Math.ceil</code>, <code>Date.now</code>, <code>Math.floor</code>, <code>String(s % 60).padStart</code>, <code>String</code>

**Assignments** <code>el.textContent</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function tick() {
  const el = $(".clock");
  if (el) {
    const s = state.end
      ? Math.max(0, Math.ceil((state.end - Date.now()) / 1000))
      : state.preferences.focus * 60;
    el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
}
~~~
