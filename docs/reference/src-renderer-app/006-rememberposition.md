# rememberPosition

[Module](README.md) · [Source at line 64](../../../src/renderer/app.js#L64)

Capture the current scroll position, catalog filters and calendar selection for Back/Forward.

**Inputs** No explicit parameters.

**Calls** <code>catalogPosition</code>

**Assignments** <code>positions[pos]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function rememberPosition(){
  positions[pos]={y:window.scrollY,catalog:catalogPosition(),month,day};
}
~~~
