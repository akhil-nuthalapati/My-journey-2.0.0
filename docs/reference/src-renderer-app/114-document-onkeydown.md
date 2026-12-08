# document.onkeydown

[Module](README.md) · [Source at line 889](../../../src/renderer/app.js#L889)

Implements document.onkeydown.

**Inputs** <code>e</code>

**Calls** <code>document.body.classList.contains</code>, <code>exitViewer</code>, <code>document.querySelector('[data-act="go"]').click</code>, <code>document.querySelector</code>

**Return expressions** <code>exitViewer()</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e) => {
  if (e.key === "Escape" && document.body.classList.contains("viewer"))
    return exitViewer();
  if (e.target.id === "url" && e.key === "Enter")
    document.querySelector('[data-act="go"]').click();
}
~~~
