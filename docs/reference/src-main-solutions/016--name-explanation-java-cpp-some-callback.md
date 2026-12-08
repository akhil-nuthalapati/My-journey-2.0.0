# ["name", "explanation", "java", "cpp"].some callback

[Module](README.md) · [Source at line 115](../../../src/main/solutions.cjs#L115)

Callback supplied to ["name", "explanation", "java", "cpp"].some inside draft.methods.some callback.

**Inputs** <code>k</code>

**Enclosing function** <code>draft.methods.some callback</code>

**Calls** <code>m[k].trim</code>

**Return expressions** <code>typeof m[k] !== "string" &amp;#124;&amp;#124; !m[k].trim()</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(k) => typeof m[k] !== "string" || !m[k].trim()
~~~
