import {chapters} from "./chapters.js";
import briefs from "../data/practice-briefs.json";
import {problemRoute} from "./practice-workspace.js";

export function initializeTools(state){
  state.studio??={};
  const s=state.studio;
  for(const key of ["mistakes","projects","chats","mocks"])s[key]??=[];
  s.recall??={};s.mastery??={};
  return s;
}
export function makeIndex(state,library,tracks){
  const rows=[];
  for(const [i,subject] of library.entries()){
    const group=Object.keys(tracks).find(k=>tracks[k].includes(subject.name));
    for(const c of subject.concepts)rows.push({title:subject.name+" · "+c.name,text:[...c.points,...c.questions].join("\n"),route:"study/"+JSON.stringify([group,i,c.name])});
  }
  for(const [i,chapter] of chapters.entries())for(const concept of chapter.concepts){
    const lesson=chapter.lessons?.[concept];
    rows.push({title:chapter.name+" · "+concept,text:[...(lesson?.points||[]),...(lesson?.questions||[])].join("\n"),route:"study/"+JSON.stringify(["DSA practice",-i-1,concept])});
  }
  rows.push({title:"Study notes",text:state.notes,route:"Notes"});
  for(const [url,r] of Object.entries(state.problemWork))rows.push({title:r.title,text:[briefs[url.split("/").filter(Boolean).pop()],r.attempt].filter(Boolean).join("\n"),route:problemRoute(url,r.title,"My attempt")});
  for(const m of state.studio.mistakes)rows.push({title:m.tag+" · "+m.title,text:m.text,route:m.route||"Study tools"});
  for(const p of state.studio.projects)rows.push({title:p.title,text:p.evidence,route:"Study tools"});
  return rows;
}
export function findPassages(rows,query){
  const words=query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>1);
  return rows.map(row=>({row,score:words.reduce((s,w)=>s+(row.title.toLowerCase().includes(w)?4:0)+(row.text.toLowerCase().includes(w)?1:0),0)})).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,8).map(r=>r.row);
}
export function mountTutor({state,api,save,nav,current,library,tracks}){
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
export function recallDate(days){const d=new Date();d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
export function recordRecall(state,url,title,rating){
  const prev=state.studio.recall[url];
  const interval=rating==="Independent"?Math.min(45,Math.max(3,(prev?.interval||1)*2)):rating==="Used a hint"?2:1;
  state.studio.recall[url]={title,rating,interval,due:recallDate(interval)};
}
