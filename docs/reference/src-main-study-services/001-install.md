# install

[Module](README.md) · [Source at line 2](../../../src/main/study-services.cjs#L2)

Implements module.exports.

**Inputs** <code>handle</code>, <code>getWindow</code>, <code>dialog</code>

**Calls** <code>handle</code>, <code>require</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function install(handle,getWindow,dialog){
  let running=null;
  handle("runCode",require("./code-runner.cjs"));
  handle("stopTutor",()=>running?.abort());
  handle("tutor",async({model,messages,context,mode}={})=>{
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
  });
  handle("readBackup",async()=>{
    const {filePaths}=await dialog.showOpenDialog(getWindow(),{properties:["openFile"],filters:[{name:"My Journey backup",extensions:["json"]}]});
    if(!filePaths.length)return null;
    if((await fs.stat(filePaths[0])).size>40*1024*1024)throw Error("Backup exceeds 40 MiB.");
    const data=JSON.parse(await fs.readFile(filePaths[0],"utf8"));
    if(![1,2].includes(data?.version)||!Array.isArray(data.tasks)||!data.tasks.every(t=>typeof t?.id==="string"&&typeof t.title==="string"&&typeof t.track==="string"&&typeof t.done==="boolean"&&Number.isFinite(t.min)&&/^\d{4}-\d{2}-\d{2}$/.test(t.date))||typeof data.notes!=="string"||!Array.isArray(data.bookmarks))throw Error("This file is not a supported My Journey workspace.");
    if(/"(?:__proto__|constructor|prototype)"\s*:/.test(JSON.stringify(data)))throw Error("Invalid backup keys.");
    const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
    const text=v=>typeof v==="string";
    const guarded=(v,fn)=>v===undefined||fn(v);
    const mapOf=(v,fn)=>object(v)&&Object.values(v).every(fn);
    const http=v=>{try{return ["http:","https:"].includes(new URL(v).protocol);}catch{return false;}};
    const list=(v,fn)=>Array.isArray(v)&&v.every(fn);
    const item=r=>object(r)&&text(r.id);
    const records=data.studio||{};
    const valid=object(records)&&guarded(data.preferences,object)&&
      data.bookmarks.every(r=>Array.isArray(r)&&text(r[0])&&http(r[1]))&&
      guarded(data.reviewed,v=>mapOf(v,x=>typeof x==="boolean"))&&
      guarded(data.customLinks,v=>mapOf(v,arr=>list(arr,p=>object(p)&&http(p.url)&&text(p.title))))&&
      guarded(data.problemWork,v=>mapOf(v,r=>object(r)&&text(r.title))&&Object.keys(v).every(http))&&
      guarded(data.playgrounds,v=>mapOf(v,r=>object(r)&&["sql","java","cpp"].includes(r.lang)&&mapOf(r.scripts,text)))&&
      guarded(data.practice,v=>object(v)&&Number.isInteger(v.item)&&object(v.records))&&
      guarded(records.recall,v=>mapOf(v,r=>object(r)&&text(r.title)&&text(r.due)&&text(r.rating))&&Object.keys(v).every(http))&&
      guarded(records.mastery,v=>mapOf(v,r=>object(r)&&text(r.title)&&text(r.level)))&&
      guarded(records.mistakes,v=>list(v,r=>item(r)&&text(r.title)&&text(r.tag)&&text(r.text)&&text(r.route)))&&
      guarded(records.chats,v=>list(v,r=>item(r)&&text(r.title)&&list(r.messages,m=>object(m)&&text(m.content)&&["user","assistant"].includes(m.role))))&&
      guarded(records.mocks,v=>list(v,r=>item(r)&&Number.isInteger(r.exercise)&&Array.isArray(r.answers)&&text(r.role)))&&
      guarded(records.projects,v=>list(v,r=>item(r)&&text(r.title)&&text(r.evidence)&&(!r.artifact||text(r.artifact.name)&&(!r.artifact.image||/^data:image\/(?:png|jpeg);base64,/.test(r.artifact.image)))));
    if(!valid)throw Error("Invalid workspace records. The current workspace has been preserved.");
    return data;
  });
}
~~~
