# children

[Module](README.md) · [Source at line 116](../../../scripts/document-reference.mjs#L116)

Produces <code>Object.values(n).flatMap(x=&gt;Array.isArray(x)?x:[x]).filter(x=&gt;x&amp;&amp;typeof x==="object"&amp;&amp;x.type)</code>.

**Inputs** <code>n</code>

**Calls** <code>Object.values(n).flatMap(x=&gt;Array.isArray(x)?x:[x]).filter</code>, <code>Object.values(n).flatMap</code>, <code>Object.values</code>

**Return expressions** <code>Object.values(n).flatMap(x=&gt;Array.isArray(x)?x:[x]).filter(x=&gt;x&amp;&amp;typeof x==="object"&amp;&amp;x.type)</code>

## Implementation

~~~javascript
function children(n){return Object.values(n).flatMap(x=>Array.isArray(x)?x:[x]).filter(x=>x&&typeof x==="object"&&x.type);}
~~~
