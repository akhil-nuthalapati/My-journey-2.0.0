# $("#back").onclick

[Module](README.md) · [Source at line 826](../../../src/renderer/app.js#L826)

Implements $("#back").onclick.

**Inputs** No explicit parameters.

**Calls** <code>rememberPosition</code>, <code>$</code>, <code>restorePosition</code>

**Assignments** <code>$("#search").value</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
  if (pos) {
    rememberPosition();
    pos--;
    $("#search").value = "";
    restorePosition();
  }
}
~~~
