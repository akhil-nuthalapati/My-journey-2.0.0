# exercises.findIndex callback

[Module](README.md) · [Source at line 132](../../../src/renderer/practice.js#L132)

Callback supplied to exercises.findIndex inside Object.entries(p.records)
      .filter(([, v]) => v.mistake || v.ou….

**Inputs** <code>x</code>

**Enclosing function** <code>Object.entries(p.records)
      .filter(([, v]) =&gt; v.mistake &#124;&#124; v.outcome === "Needs retry")
      .map callback</code>

**Return expressions** <code>x[1] === t</code>

[See this feature in the running application](../../images/drills.png)

## Implementation

~~~javascript
(x) => x[1] === t
~~~
