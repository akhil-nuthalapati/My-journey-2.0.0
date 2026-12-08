# specs

[Module](README.md) · [Source at line 11](../../../src/main/ollama-setup.cjs#L11)

Estimate the local model tier using RAM, available model storage and detected NVIDIA memory.

**Inputs** No explicit parameters.

**Calls** <code>run</code>, <code>stdout.trim().split(/\r?\n/).map(line=&gt;{</code>, <code>stdout.trim().split(/\r?\n/).map</code>, <code>stdout.trim().split</code>, <code>stdout.trim</code>, <code>path.join</code>, <code>os.homedir</code>, <code>require("node:fs").existsSync</code>, <code>require</code>, <code>path.dirname</code>, <code>fs.statfs</code>, <code>os.totalmem</code> (additional operations appear in the source below).

**Assignments** <code>gpu</code>, <code>folder</code>, <code>disk</code>

**Return expressions** <code>{cpu:os.cpus()[0]?.model,ram,gpu,disk,model:candidates.at(-1)&amp;#124;&amp;#124;null}</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
async function specs() {
  let gpu=null, disk=null;
  try {
    const {stdout}=await run("nvidia-smi.exe",["--query-gpu=name,memory.total","--format=csv,noheader,nounits"],{windowsHide:true,timeout:4000});
    gpu=stdout.trim().split(/\r?\n/).map(line=>{
      const [name,mib]=line.split(/,\s*/); return {name,vram:Number(mib)/1024};
    }).sort((a,b)=>b.vram-a.vram)[0];
  } catch {}
  try{
    let folder=process.env.OLLAMA_MODELS || path.join(os.homedir(),".ollama","models");
    while(!require("node:fs").existsSync(folder) && folder!==path.dirname(folder)) folder=path.dirname(folder);
    const stat=await fs.statfs(folder);disk=stat.bavail*stat.bsize/GiB;
  }catch{}
  const ram=os.totalmem()/GiB;
  const candidates=catalog.filter(m=>ram>=m.ram && (gpu?.vram||0)>=m.vram && (disk===null||disk*GiB>=m.gb*1e9+2*GiB));
  return {cpu:os.cpus()[0]?.model,ram,gpu,disk,model:candidates.at(-1)||null};
}
~~~
