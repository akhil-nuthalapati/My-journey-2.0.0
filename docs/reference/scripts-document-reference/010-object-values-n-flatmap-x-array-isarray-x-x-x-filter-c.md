# Object.values(n).flatMap(x=>Array.isArray(x)?x:[x]).filter callback

[Module](README.md) · [Source at line 116](../../../scripts/document-reference.mjs#L116)

Callback supplied to Object.values(n).flatMap(x=>Array.isArray(x)?x:[x]).filter inside children.

**Inputs** <code>x</code>

**Enclosing function** <code>children</code>

**Return expressions** <code>x&amp;&amp;typeof x==="object"&amp;&amp;x.type</code>

## Implementation

~~~javascript
x=>x&&typeof x==="object"&&x.type
~~~
