const os = require("node:os");
const fs = require("node:fs/promises");
const path = require("node:path");
const run = require("node:util").promisify(require("node:child_process").execFile);
const GiB = 2 ** 30;
const catalog = [
  {name:"qwen3.5:0.8b", gb:1.0, ram:7, vram:0},
  {name:"qwen3.5:4b", gb:3.4, ram:14, vram:5},
  {name:"qwen3.5:9b", gb:6.6, ram:23, vram:10}
];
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
module.exports=function(handle,shell){
  let installing=false, pulling=false;
  handle("hardware",specs);
  handle("installOllama",async()=>{
    if(installing) throw Error("Ollama installation already in progress.");
    installing=true;
    try{
      await run("winget.exe",["install","--id","Ollama.Ollama","--exact","--source","winget","--accept-source-agreements","--accept-package-agreements"],{windowsHide:true,timeout:15*60000});
      return "Installer finished. Start Ollama and refresh models.";
    } catch(err){
      if(err.code==="ENOENT"){
        await shell.openExternal("https://ollama.com/download/windows");
        return "Opened the official Windows installer page. Install Ollama, then refresh.";
      }
      throw Error("Windows Package Manager could not finish. Open the official download or start Ollama if already installed.");
    }finally{installing=false;}
  });
  handle("ollamaDownloadPage",()=>shell.openExternal("https://ollama.com/download/windows"));
  handle("pullRecommended",async(name)=>{
    if(pulling) throw Error("A model download is already in progress.");
    pulling=true;
    try{
      const {model}=await specs();
      if(!model||model.name!==name) throw Error("Hardware or disk availability changed. Reopen setup to check again.");
      const r=await fetch("http://127.0.0.1:11434/api/pull",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:name,stream:false}),signal:AbortSignal.timeout(60*60000)});
      if(!r.ok || (await r.json()).status!=="success")throw Error("Ollama could not complete the download.");
      return name+" installed. Select it in the model picker.";
    }finally{pulling=false;}
  });
};
