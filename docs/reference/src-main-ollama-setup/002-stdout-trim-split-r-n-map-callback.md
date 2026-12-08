# stdout.trim().split(/\r?\n/).map callback

[Module](README.md) · [Source at line 15](../../../src/main/ollama-setup.cjs#L15)

Callback supplied to stdout.trim().split(/\r?\n/).map inside specs.

**Inputs** <code>line</code>

**Enclosing function** <code>specs</code>

**Calls** <code>line.split</code>, <code>Number</code>

**Return expressions** <code>{name,vram:Number(mib)/1024}</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
line=>{
      const [name,mib]=line.split(/,\s*/); return {name,vram:Number(mib)/1024};
    }
~~~
