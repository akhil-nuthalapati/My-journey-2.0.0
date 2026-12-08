# capture

[Module](README.md) · [Source at line 935](../../../src/renderer/app.js#L935)

Produces <code>()=&gt;{ clearTimeout(curtainTimer); stack.splice(0,stack.length,...history); pos=position;positions.splice(0,positions.le…</code>.

**Inputs** No explicit parameters.

**Calls** <code>rememberPosition</code>, <code>stack.slice</code>, <code>positions.slice</code>, <code>$</code>

**Assignments** <code>$("#search").value</code>

**Return expressions** <code>()=&gt;{ clearTimeout(curtainTimer); stack.splice(0,stack.length,...history); pos=position;positions.splice(0,positions.le…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
()=>{
  rememberPosition();
  const history=stack.slice(), savedPositions=positions.slice(), position=pos, search=$("#search").value;
  $("#search").value="";
  return ()=>{
    clearTimeout(curtainTimer);
    stack.splice(0,stack.length,...history);
    pos=position;positions.splice(0,positions.length,...savedPositions);
    $("#search").value=search;
    restorePosition();
  };
}
~~~
