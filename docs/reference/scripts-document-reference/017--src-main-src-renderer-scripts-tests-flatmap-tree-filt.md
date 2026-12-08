# ["src/main","src/renderer","scripts","tests"].flatMap(tree).filter callback

[Module](README.md) · [Source at line 157](../../../scripts/document-reference.mjs#L157)

Callback supplied to ["src/main","src/renderer","scripts","tests"].flatMap(tree).filter.

**Inputs** <code>f</code>

**Calls** <code>/\.(?:js&#124;cjs&#124;mjs&#124;py)$/.test</code>

**Return expressions** <code>/\.(?:js&amp;#124;cjs&amp;#124;mjs&amp;#124;py)$/.test(f)</code>

## Implementation

~~~javascript
f=>/\.(?:js|cjs|mjs|py)$/.test(f)
~~~
