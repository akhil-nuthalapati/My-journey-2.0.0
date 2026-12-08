# Object.entries(p.records) .filter(([, v]) => v.mistake &#124;&#124; v.outcome === "Needs retry") .map callback

[Module](README.md) · [Source at line 128](../../../src/renderer/practice.js#L128)

Callback supplied to Object.entries(p.records)
      .filter(([, v]) => v.mistake || v.ou… inside practiceView.

**Inputs** <code>[t, v]</code>

**Enclosing function** <code>practiceView</code>

**Calls** <code>button</code>, <code>exercises.findIndex</code>, <code>escape</code>

**Return expressions** <code>button( t, "drill-item", exercises.findIndex((x) =&gt; x[1] === t), ) + " " + escape(v.mistake &amp;#124;&amp;#124; "Retry")</code>

[See this feature in the running application](../../images/drills.png)

## Implementation

~~~javascript
([t, v]) =>
          button(
            t,
            "drill-item",
            exercises.findIndex((x) => x[1] === t),
          ) +
          " " +
          escape(v.mistake || "Retry")
~~~
