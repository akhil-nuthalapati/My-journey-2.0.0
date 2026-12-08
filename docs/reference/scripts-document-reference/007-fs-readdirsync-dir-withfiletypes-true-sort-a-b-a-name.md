# fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap callback

[Module](README.md) · [Source at line 115](../../../scripts/document-reference.mjs#L115)

Callback supplied to fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCom… inside tree.

**Inputs** <code>e</code>

**Enclosing function** <code>tree</code>

**Calls** <code>e.isDirectory</code>, <code>tree</code>

**Return expressions** <code>e.isDirectory()?tree(dir+"/"+e.name):[dir+"/"+e.name]</code>

## Implementation

~~~javascript
e=>e.isDirectory()?tree(dir+"/"+e.name):[dir+"/"+e.name]
~~~
