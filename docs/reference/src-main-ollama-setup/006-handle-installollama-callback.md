# handle(installOllama) callback

[Module](README.md) · [Source at line 31](../../../src/main/ollama-setup.cjs#L31)

Run the Windows Package Manager install on request and offer the official download if winget is unavailable.

**Inputs** No explicit parameters.

**Enclosing function** <code>module.exports</code>

**Calls** <code>Error</code>, <code>run</code>, <code>shell.openExternal</code>

**Assignments** <code>installing</code>

**Return expressions** <code>"Installer finished. Start Ollama and refresh models."</code>, <code>"Opened the official Windows installer page. Install Ollama, then refresh."</code>

**Explicit errors** <code>Error("Ollama installation already in progress.")</code>, <code>Error("Windows Package Manager could not finish. Open the official download or start Ollama if already installed.")</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
async()=>{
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
  }
~~~
