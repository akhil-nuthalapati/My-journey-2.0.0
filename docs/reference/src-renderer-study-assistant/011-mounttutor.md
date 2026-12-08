# mountTutor

[Module](README.md) · [Source at line 32](../../../src/renderer/study-assistant.js#L32)

Create the contextual tutor panel and bind conversations, source selection and streamed replies.

**Inputs** <code>{state,api,save,nav,current,library,tracks}</code>

**Calls** <code>document.createElement</code>, <code>pane.setAttribute</code>, <code>document.body.append</code>, <code>pane.querySelector</code>, <code>get</code>

**Assignments** <code>pane.className</code>, <code>pane.hidden</code>, <code>pane.innerHTML</code>, <code>get("history").onchange</code>, <code>get("new").onclick</code>, <code>get("find").onclick</code>, <code>get("close").onclick</code>, <code>get("stop").onclick</code>, <code>get("note").onclick</code>, <code>get("send").onclick</code>

**Return expressions** <code>{open,isBusy:()=&gt;busy,reset(){chat=null;pane.hidden=true;history();},sync(){if(!pane.hidden&amp;&amp;!busy&amp;&amp;route!==current())c…</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function mountTutor({state,api,save,nav,current,library,tracks}){
  const pane=document.createElement("section");pane.className="panel tutor-pane";pane.hidden=true;pane.setAttribute("aria-label","Ask My Journey");document.body.append(pane);
  pane.innerHTML='<div class="row spread"><h2>Ask My Journey</h2><button data-close>Close</button></div><label>Conversation<select data-history></select></label><button data-new>New conversation</button><label>Mode<select data-mode><option>Give one hint without revealing the answer</option><option>Ask one Socratic question</option><option>Explain the solution</option><option>Create a clearly labelled practice variant</option><option>Review my plan without making changes</option><option>Build a project walkthrough from my evidence</option></select></label><details open><summary>Context shared with the model</summary><div data-context></div><button data-find>Find passages for my message</button></details><div data-log></div><label>Message<textarea data-prompt></textarea></label><div class="row"><button data-send>Send</button><button data-stop disabled>Stop</button><button data-note>Save last reply to Notes</button></div><small role="status"></small>';
  const get=k=>pane.querySelector("[data-"+k+"]"),status=pane.querySelector("[role=status]");
  let chat=null,busy=false,sources=[],route="";
  function logs(){
    get("log").replaceChildren();
    for(const m of chat?.messages||[]){const p=document.createElement("p");p.textContent=(m.role==="user"?"You":"Tutor")+" · "+m.content;get("log").append(p);
      if(m.role==="assistant")for(const source of m.sources||[]){if(typeof source==="string")continue;const link=document.createElement("button");link.textContent=source.title;link.onclick=()=>nav(source.route);get("log").append(link);}}
  }
  function history(){
    const select=get("history");select.replaceChildren(new Option("New conversation",""));
    for(const c of state.studio.chats)select.add(new Option(c.title,c.id));
    select.value=chat?.id||"";logs();
  }
  function context(){
    route=current();
    const article=document.querySelector("article");
    const attempt=route.startsWith("work/")?state.problemWork[JSON.parse(route.slice(5))[0]]?.attempt:"";
    sources=[{title:article.querySelector("h1")?.textContent||"Current page",text:article.innerText.slice(0,2400)+(attempt?"\nMy attempt: "+attempt.slice(0,1200):""),route}];
    if(route==="Today"||route==="Planner"||route==="Roadmap"){
      sources.push({title:"Upcoming tasks",route:"Planner",text:state.tasks.filter(t=>!t.done&&t.date>=recallDate(0)).slice(0,12).map(t=>t.date+" "+t.title+" "+t.min+" min").join("\n")});
    }
    const lookup=get("prompt").value||article.querySelector(".work-head h2,.reading-page h2,article h2")?.textContent||"";
    sources.push(...findPassages(makeIndex(state,library,tracks),lookup).filter(r=>r.route!==route).slice(0,2));
    get("context").replaceChildren();
    for(const s of sources){const label=document.createElement("label"),input=document.createElement("input"),link=document.createElement("button");input.type="checkbox";input.checked=true;label.className="work-check";link.textContent=s.title;link.onclick=()=>{nav(s.route);if(!busy)context();};label.append(input,link);get("context").append(label);}
  }
  function open(mode,prompt){
    pane.hidden=false;if(busy)return;
    if(mode)get("mode").value=mode;
    if(prompt)get("prompt").value=prompt;
    if(prompt)chat=null;history();context();get("prompt").focus();
  }
  get("history").onchange=()=>{chat=state.studio.chats.find(c=>c.id===get("history").value)||null;logs();};
  get("new").onclick=()=>{chat=null;history();context();};
  get("find").onclick=context;
  get("close").onclick=()=>pane.hidden=true;
  get("stop").onclick=()=>api.stopTutor();
  get("note").onclick=()=>{const reply=chat?.messages.findLast(m=>m.role==="assistant");if(reply){state.notes+="\n\n"+reply.content;save();status.textContent="Saved to Notes.";}};
  get("send").onclick=async()=>{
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
  };
  return {open,isBusy:()=>busy,reset(){chat=null;pane.hidden=true;history();},sync(){if(!pane.hidden&&!busy&&route!==current())context();},hide(){pane.hidden=true;}};
}
~~~
