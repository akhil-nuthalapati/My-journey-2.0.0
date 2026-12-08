# short

[Module](README.md) · [Source at line 112](../../../scripts/document-reference.mjs#L112)

Produces <code>s.length&gt;n?s.slice(0,n-1)+"…":s</code>.

**Inputs** <code>s</code>, <code>n=120</code>

**Calls** <code>s.slice</code>

**Return expressions** <code>s.length&gt;n?s.slice(0,n-1)+"…":s</code>

## Implementation

~~~javascript
(s,n=120)=>s.length>n?s.slice(0,n-1)+"…":s
~~~
