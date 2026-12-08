# write

[Module](README.md) · [Source at line 114](../../../scripts/document-reference.mjs#L114)

Coordinates <code>fs.mkdirSync</code>, <code>path.dirname</code>, <code>fs.writeFileSync</code>, <code>body.trimEnd</code>.

**Inputs** <code>file</code>, <code>body</code>

**Calls** <code>fs.mkdirSync</code>, <code>path.dirname</code>, <code>fs.writeFileSync</code>, <code>body.trimEnd</code>

## Implementation

~~~javascript
(file,body)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,body.trimEnd()+"\n");}
~~~
