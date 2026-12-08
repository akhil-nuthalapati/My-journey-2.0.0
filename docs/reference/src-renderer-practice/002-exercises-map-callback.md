# exercises .map callback

[Module](README.md) · [Source at line 82](../../../src/renderer/practice.js#L82)

Callback supplied to exercises
      .map inside practiceView.

**Inputs** <code>x</code>, <code>n</code>

**Enclosing function** <code>practiceView</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;option value="' + n + '" ' + (i === n ? "selected" : "") + "&gt;" + escape(p.interview ? "Exercise " + (n + 1) : x[1]) +…</code>

[See this feature in the running application](../../images/drills.png)

## Implementation

~~~javascript
(x, n) =>
          '<option value="' +
          n +
          '" ' +
          (i === n ? "selected" : "") +
          ">" +
          escape(p.interview ? "Exercise " + (n + 1) : x[1]) +
          "</option>"
~~~
