# studyRoute

[Module](README.md) · [Source at line 135](../../../src/renderer/app.js#L135)

Encode the subject group, chapter index and optional concept into a routable string.

**Inputs** <code>g = group</code>, <code>i = selected</code>, <code>c = ""</code>

**Calls** <code>JSON.stringify</code>

**Return expressions** <code>"study/" + JSON.stringify([g, i, c])</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function studyRoute(g = group, i = selected, c = "") {
  return "study/" + JSON.stringify([g, i, c]);
}
~~~
