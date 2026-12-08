# text

[Module](README.md) · [Source at line 120](../../../scripts/document-reference.mjs#L120)

Produces <code>n?src.slice(n.start,n.end):""</code> inside jsDefs.

**Inputs** <code>n</code>

**Enclosing function** <code>jsDefs</code>

**Calls** <code>src.slice</code>

**Return expressions** <code>n?src.slice(n.start,n.end):""</code>

## Implementation

~~~javascript
n=>n?src.slice(n.start,n.end):""
~~~
