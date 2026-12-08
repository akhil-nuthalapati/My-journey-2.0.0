# handle(pullRecommended) callback

[Module](README.md) · [Source at line 46](../../../src/main/ollama-setup.cjs#L46)

Recheck hardware fit, then ask local Ollama to download the selected recommended model.

**Inputs** <code>name</code>

**Enclosing function** <code>module.exports</code>

**Calls** <code>Error</code>, <code>specs</code>, <code>fetch</code>, <code>JSON.stringify</code>, <code>AbortSignal.timeout</code>, <code>r.json</code>

**Assignments** <code>pulling</code>

**Return expressions** <code>name+" installed. Select it in the model picker."</code>

**Explicit errors** <code>Error("A model download is already in progress.")</code>, <code>Error("Hardware or disk availability changed. Reopen setup to check again.")</code>, <code>Error("Ollama could not complete the download.")</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
async(name)=>{
    if(pulling) throw Error("A model download is already in progress.");
    pulling=true;
    try{
      const {model}=await specs();
      if(!model||model.name!==name) throw Error("Hardware or disk availability changed. Reopen setup to check again.");
      const r=await fetch("http://127.0.0.1:11434/api/pull",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:name,stream:false}),signal:AbortSignal.timeout(60*60000)});
      if(!r.ok || (await r.json()).status!=="success")throw Error("Ollama could not complete the download.");
      return name+" installed. Select it in the model picker.";
    }finally{pulling=false;}
  }
~~~
