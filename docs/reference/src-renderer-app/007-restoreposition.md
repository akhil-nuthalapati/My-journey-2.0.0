# restorePosition

[Module](README.md) · [Source at line 67](../../../src/renderer/app.js#L67)

Reapply the stored filters and date, render the destination, then restore vertical scroll.

**Inputs** No explicit parameters.

**Calls** <code>restoreCatalog</code>, <code>render</code>, <code>window.scrollTo</code>

**Assignments** <code>day</code>, <code>month</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function restorePosition(){
  const snapshot=positions[pos];
  if(snapshot){restoreCatalog(snapshot.catalog);day=snapshot.day;month=snapshot.month;}
  render();window.scrollTo(0,snapshot?.y||0);
}
~~~
