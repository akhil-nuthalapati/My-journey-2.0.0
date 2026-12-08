# controls

[Module](README.md) · [Source at line 204](../../../src/renderer/app.js#L204)

Produces <code>'&lt;div class="row spread"&gt;&lt;h2&gt;Study tasks&lt;/h2&gt;' + button("+ Add task", "add", "", "primary") + "&lt;/div&gt;"</code>.

**Inputs** No explicit parameters.

**Calls** <code>button</code>

**Return expressions** <code>'&lt;div class="row spread"&gt;&lt;h2&gt;Study tasks&lt;/h2&gt;' + button("+ Add task", "add", "", "primary") + "&lt;/div&gt;"</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function controls() {
  return (
    '<div class="row spread"><h2>Study tasks</h2>' +
    button("+ Add task", "add", "", "primary") +
    "</div>"
  );
}
~~~
