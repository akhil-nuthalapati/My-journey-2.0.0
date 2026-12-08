# Object.entries(p.records) .filter callback

[Module](README.md) · [Source at line 126](../../../src/renderer/practice.js#L126)

Callback supplied to Object.entries(p.records)
      .filter inside practiceView.

**Inputs** <code>[, v]</code>

**Enclosing function** <code>practiceView</code>

**Return expressions** <code>v.mistake &amp;#124;&amp;#124; v.outcome === "Needs retry"</code>

[See this feature in the running application](../../images/drills.png)

## Implementation

~~~javascript
([, v]) => v.mistake || v.outcome === "Needs retry"
~~~
