# [ ...new Set([ ...state.tasks.map((t) => t.track), "OS", "Networks", "Aptitude", "Verbal", "Logical reasoning", ]), ] .map callback

[Module](README.md) · [Source at line 633](../../../src/renderer/app.js#L633)

Callback supplied to [
    ...new Set([
      ...state.tasks.map((t) => t.track),
     … inside editor.

**Inputs** <code>s</code>

**Enclosing function** <code>editor</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;option value="' + escape(s) + '"&gt;'</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(s) => '<option value="' + escape(s) + '">'
~~~
