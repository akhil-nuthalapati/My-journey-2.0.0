# get("send").onclick

[Module](README.md) · [Source at line 72](../../../src/renderer/study-assistant.js#L72)

Implements get("send").onclick in mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>get("prompt").value.trim</code>, <code>get</code>, <code>crypto.randomUUID</code>, <code>question.slice</code>, <code>state.studio.chats.push</code>, <code>[...get("context").querySelectorAll("input")].flatMap</code>, <code>get("context").querySelectorAll</code>, <code>chat.messages.push</code>, <code>history</code>, <code>save</code>, <code>document.createElement</code>, <code>get("log").append</code> (additional operations appear in the source below).

**Assignments** <code>busy</code>, <code>get(k).disabled</code>, <code>get("stop").disabled</code>, <code>chat</code>, <code>get("prompt").value</code>, <code>status.textContent</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
async()=>{
    const question=get("prompt").value.trim();if(!question||busy)return;
    busy=true;for(const k of ["send","new","history"])get(k).disabled=true;get("stop").disabled=false;
    if(!chat){chat={id:crypto.randomUUID(),title:question.slice(0,70),messages:[]};state.studio.chats.push(chat);}
    const selected=[...get("context").querySelectorAll("input")].flatMap((x,i)=>x.checked?[sources[i]]:[]);
    chat.messages.push({role:"user",content:question});get("prompt").value="";history();save();
    const live=document.createElement("p");get("log").append(live);status.textContent="Waiting for local Ollama…";
    const off=api.onTutorText(t=>{live.textContent+=t;status.textContent="Generating…";});
    try{const r=await api.tutor({model:state.preferences.ollamaModel,messages:chat.messages,context:selected.map(s=>s.title+"\n"+s.text).join("\n\n"),mode:get("mode").value});chat.messages.push({role:"assistant",content:r.content,model:r.model,sources:selected.map(({title,route})=>({title,route}))});await save();logs();status.textContent=r.model;}
    catch(e){status.textContent=e.message;if(live.textContent){chat.messages.push({role:"assistant",content:live.textContent+" [interrupted]"});save();}get("prompt").value=question;}
    finally{off();busy=false;get("stop").disabled=true;for(const k of ["send","new","history"])get(k).disabled=false;}
  }
~~~
