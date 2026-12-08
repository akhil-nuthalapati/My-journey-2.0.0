# exitViewer

[Module](README.md) · [Source at line 383](../../../src/renderer/app.js#L383)

Walk back past browser routes and restore the previous application screen.

**Inputs** No explicit parameters.

**Calls** <code>["Platform viewer", "Web Research"].includes</code>, <code>restorePosition</code>, <code>nav</code>

**Assignments** <code>pos</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function exitViewer() {
  let i = pos - 1;
  while (i >= 0 && ["Platform viewer", "Web Research"].includes(stack[i])) i--;
  if (i >= 0) {
    pos = i;
    restorePosition();
  } else nav("Today");
}
~~~
