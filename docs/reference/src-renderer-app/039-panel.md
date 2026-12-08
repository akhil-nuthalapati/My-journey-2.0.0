# panel

[Module](README.md) · [Source at line 211](../../../src/renderer/app.js#L211)

Produces <code>'&lt;section class="panel ' + extra + '"&gt;' + content + "&lt;/section&gt;"</code>.

**Inputs** <code>content</code>, <code>extra = ""</code>

**Return expressions** <code>'&lt;section class="panel ' + extra + '"&gt;' + content + "&lt;/section&gt;"</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function panel(content, extra = "") {
  return '<section class="panel ' + extra + '">' + content + "</section>";
}
~~~
