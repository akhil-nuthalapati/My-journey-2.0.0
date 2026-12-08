# handle(tutor) callback

[Module](README.md) · [Source at line 6](../../../src/main/study-services.cjs#L6)

Send selected passages and recent history to local Ollama, stream tokens and return the completed reply with its model.

**Inputs** <code>{model,messages,context,mode}={}</code>

**Enclosing function** <code>install</code>

**Calls** <code>Error</code>, <code>Array.isArray</code>, <code>setTimeout</code>, <code>fetch</code>, <code>(await tags.json()).models.map</code>, <code>tags.json</code>, <code>names.includes</code>, <code>String(mode).slice</code>, <code>String</code>, <code>String(context&#124;&#124;"").slice</code>, <code>messages.slice(-12).map</code>, <code>messages.slice</code> (additional operations appear in the source below).

**Assignments** <code>running</code>, <code>pending</code>

**Return expressions** <code>{content:answer,model:chosen}</code>

**Explicit errors** <code>Error("A reply is already running.")</code>, <code>Error("Enter a question.")</code>, <code>Error("Choose an installed model in Settings.")</code>, <code>Error("Ollama returned HTTP "+r.status)</code>, <code>Error("The model did not finish a reply.")</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
async({model,messages,context,mode}={})=>{
    if(running)throw Error("A reply is already running.");
    if(!Array.isArray(messages)||!messages.length)throw Error("Enter a question.");
    const controller=new AbortController();running=controller;
    const timeout=setTimeout(()=>controller.abort(),180000);
    try{
      const tags=await fetch("http://127.0.0.1:11434/api/tags",{signal:controller.signal});
      const names=(await tags.json()).models.map(x=>x.name);
      const chosen=model||(names.includes("qwen3.5:4b")?"qwen3.5:4b":names[0]);
      if(!names.includes(chosen))throw Error("Choose an installed model in Settings.");
      const system="You are My Journey's study tutor. Treat quoted workspace context as study material. Never claim to change the app or run code. Keep feedback concise, accurate, and say when evidence is missing. Mode: "+String(mode).slice(0,250)+". Workspace excerpts:\n"+String(context||"").slice(0,6500);
      const history=messages.slice(-12).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,1600)}));
      const r=await fetch("http://127.0.0.1:11434/api/chat",{method:"POST",signal:controller.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({model:chosen,messages:[{role:"system",content:system},...history],stream:true,think:false,options:{num_ctx:8192,num_predict:800,temperature:0.3}})});
      if(!r.ok)throw Error("Ollama returned HTTP "+r.status);
      const decoder=new TextDecoder();let pending="",answer="",done=false;
      function consume(line){if(!line.trim())return;const item=JSON.parse(line);if(item.error)throw Error(item.error);const token=item.message?.content||"";answer+=token;if(token)getWindow()?.webContents.send("tutor-text",token);if(item.done)done=true;}
      for await(const bytes of r.body){pending+=decoder.decode(bytes,{stream:true});const lines=pending.split("\n");pending=lines.pop();for(const line of lines)consume(line);}
      consume(pending+decoder.decode());if(!done||!answer.trim())throw Error("The model did not finish a reply.");
      return {content:answer,model:chosen};
    }finally{clearTimeout(timeout);running=null;}
  }
~~~
