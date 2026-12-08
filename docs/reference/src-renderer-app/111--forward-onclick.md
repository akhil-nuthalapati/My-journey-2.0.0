# $("#forward").onclick

[Module](README.md) · [Source at line 834](../../../src/renderer/app.js#L834)

Implements $("#forward").onclick.

**Inputs** No explicit parameters.

**Calls** <code>rememberPosition</code>, <code>$</code>, <code>restorePosition</code>

**Assignments** <code>$("#search").value</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
  if (pos < stack.length - 1) {
    rememberPosition();
    pos++;
    $("#search").value = "";
    restorePosition();
  }
}
~~~
