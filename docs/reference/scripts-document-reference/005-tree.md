# tree

[Module](README.md) · [Source at line 115](../../../scripts/document-reference.mjs#L115)

Produces <code>fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=&gt;a.name.localeCompare(b.name)).flatMap(e=&gt;e.isDirectory()?tree(dir+…</code>.

**Inputs** <code>dir</code>

**Calls** <code>fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=&gt;a.name.localeCompare(…</code>, <code>fs.readdirSync(dir,{withFileTypes:true}).sort</code>, <code>fs.readdirSync</code>

**Return expressions** <code>fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=&gt;a.name.localeCompare(b.name)).flatMap(e=&gt;e.isDirectory()?tree(dir+…</code>

## Implementation

~~~javascript
function tree(dir){return fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e=>e.isDirectory()?tree(dir+"/"+e.name):[dir+"/"+e.name]);}
~~~
