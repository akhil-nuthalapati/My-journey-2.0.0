# rows.filter callback

[Module](README.md) · [Source at line 44](../../../src/main/code-runner.cjs#L44)

Callback supplied to rows.filter inside runCode.

**Inputs** <code>r</code>

**Enclosing function** <code>runCode</code>

**Calls** <code>String</code>

**Return expressions** <code>String(r.expected)!==r.actual</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
r=>String(r.expected)!==r.actual
~~~
