# module.exports

[Module](README.md) · [Source at line 28](../../../src/main/ollama-setup.cjs#L28)

Implements module.exports.

**Inputs** <code>handle</code>, <code>shell</code>

**Calls** <code>handle</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
function(handle,shell){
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
}
~~~
