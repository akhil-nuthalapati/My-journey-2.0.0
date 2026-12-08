# inline callback

[Module](README.md) · [Source at line 939](../../../src/renderer/app.js#L939)

Coordinates <code>clearTimeout</code>, <code>stack.splice</code>, <code>positions.splice</code>, <code>$</code> inside capture.

**Inputs** No explicit parameters.

**Enclosing function** <code>capture</code>

**Calls** <code>clearTimeout</code>, <code>stack.splice</code>, <code>positions.splice</code>, <code>$</code>, <code>restorePosition</code>

**Assignments** <code>pos</code>, <code>$("#search").value</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
()=>{
    clearTimeout(curtainTimer);
    stack.splice(0,stack.length,...history);
    pos=position;positions.splice(0,positions.length,...savedPositions);
    $("#search").value=search;
    restorePosition();
  }
~~~
