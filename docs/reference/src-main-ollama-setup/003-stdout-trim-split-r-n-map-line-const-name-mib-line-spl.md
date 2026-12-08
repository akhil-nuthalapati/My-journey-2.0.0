# stdout.trim().split(/\r?\n/).map(line=>{ const [name,mib]=line.split(/,\s*/); return {name,vram:Number(mib)/1024}; }).sort callback

[Module](README.md) · [Source at line 17](../../../src/main/ollama-setup.cjs#L17)

Callback supplied to stdout.trim().split(/\r?\n/).map(line=>{
      const [name,mib]=line.… inside specs.

**Inputs** <code>a</code>, <code>b</code>

**Enclosing function** <code>specs</code>

**Return expressions** <code>b.vram-a.vram</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
(a,b)=>b.vram-a.vram
~~~
