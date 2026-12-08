# Object.values(n).flatMap callback

[Module](README.md) · [Source at line 116](../../../scripts/document-reference.mjs#L116)

Callback supplied to Object.values(n).flatMap inside children.

**Inputs** <code>x</code>

**Enclosing function** <code>children</code>

**Calls** <code>Array.isArray</code>

**Return expressions** <code>Array.isArray(x)?x:[x]</code>

## Implementation

~~~javascript
x=>Array.isArray(x)?x:[x]
~~~
