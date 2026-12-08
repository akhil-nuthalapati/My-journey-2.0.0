# tree("scripts").filter callback

[Module](README.md) · [Source at line 185](../../../scripts/document-reference.mjs#L185)

Callback supplied to tree("scripts").filter.

**Inputs** <code>f</code>

**Calls** <code>f.includes</code>

**Return expressions** <code>!f.includes("__pycache__")</code>

## Implementation

~~~javascript
f=>!f.includes("__pycache__")
~~~
