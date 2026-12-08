# ["Unattempted", "Needs retry", "With a hint", "Independent"] .map callback

[Module](README.md) · [Source at line 116](../../../src/renderer/practice.js#L116)

Callback supplied to ["Unattempted", "Needs retry", "With a hint", "Independent"]
      .… inside practiceView.

**Inputs** <code>v</code>

**Enclosing function** <code>practiceView</code>

**Return expressions** <code>"&lt;option " + ((r.outcome &amp;#124;&amp;#124; "Unattempted") === v ? "selected" : "") + "&gt;" + v + "&lt;/option&gt;"</code>

[See this feature in the running application](../../images/drills.png)

## Implementation

~~~javascript
(v) =>
          "<option " +
          ((r.outcome || "Unattempted") === v ? "selected" : "") +
          ">" +
          v +
          "</option>"
~~~
