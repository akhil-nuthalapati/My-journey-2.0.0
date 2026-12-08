# fs.readdirSync(dir,{withFileTypes:true}).sort callback

[Module](README.md) · [Source at line 115](../../../scripts/document-reference.mjs#L115)

Callback supplied to fs.readdirSync(dir,{withFileTypes:true}).sort inside tree.

**Inputs** <code>a</code>, <code>b</code>

**Enclosing function** <code>tree</code>

**Calls** <code>a.name.localeCompare</code>

**Return expressions** <code>a.name.localeCompare(b.name)</code>

## Implementation

~~~javascript
(a,b)=>a.name.localeCompare(b.name)
~~~
