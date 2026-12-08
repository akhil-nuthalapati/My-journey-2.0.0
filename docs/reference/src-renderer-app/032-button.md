# button

[Module](README.md) · [Source at line 122](../../../src/renderer/app.js#L122)

Produces <code>'&lt;button class="' + cls + '" data-act="' + act + '" data-arg="' + escape(arg) + '"&gt;' + escape(label) + "&lt;/button&gt;"</code>.

**Inputs** <code>label</code>, <code>act</code>, <code>arg = ""</code>, <code>cls = ""</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;button class="' + cls + '" data-act="' + act + '" data-arg="' + escape(arg) + '"&gt;' + escape(label) + "&lt;/button&gt;"</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function button(label, act, arg = "", cls = "") {
  return (
    '<button class="' +
    cls +
    '" data-act="' +
    act +
    '" data-arg="' +
    escape(arg) +
    '">' +
    escape(label) +
    "</button>"
  );
}
~~~
