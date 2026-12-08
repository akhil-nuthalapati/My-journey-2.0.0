# api.onLeaveViewer callback

[Module](README.md) · [Source at line 391](../../../src/renderer/app.js#L391)

Callback supplied to api.onLeaveViewer.

**Inputs** No explicit parameters.

**Calls** <code>document.body.classList.contains</code>, <code>exitViewer</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
  if (document.body.classList.contains("viewer")) exitViewer();
}
~~~
