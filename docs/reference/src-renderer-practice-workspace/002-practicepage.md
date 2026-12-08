# practicePage

[Module](README.md) · [Source at line 10](../../../src/renderer/practice-workspace.js#L10)

Coordinates <code>new URL(url).pathname.split("/").filter(Boolean).pop</code>, <code>new URL(url).pathname.split("/").filter</code>, <code>new URL(url).pathname.split</code>, <code>catalog.find</code>.

**Inputs** <code>host</code>, <code>url</code>, <code>title</code>, <code>tab</code>, <code>ctx</code>

**Calls** <code>new URL(url).pathname.split("/").filter(Boolean).pop</code>, <code>new URL(url).pathname.split("/").filter</code>, <code>new URL(url).pathname.split</code>, <code>catalog.find</code>, <code>Object.values(state.customLinks).flat().find</code>, <code>Object.values(state.customLinks).flat</code>, <code>Object.values</code>, <code>escape</code>, <code>[meta.category,meta.difficulty].join</code>, <code>flag</code>, <code>tabs.map(t=&gt;button(t,"nav",problemRoute(url,title,t),t===tab?"active":""))…</code>, <code>tabs.map</code> (additional operations appear in the source below).

**Assignments** <code>state.problemWork[url]</code>, <code>host.innerHTML</code>, <code>body.innerHTML</code>, <code>body.querySelector("form").onsubmit</code>, <code>body.querySelector("[data-variant]").onclick</code>, <code>scratch.value</code>, <code>scratch.oninput</code>, <code>body.id</code>, <code>body.querySelector(".problem-brief").textContent</code>, <code>body.querySelector("[data-full]").onclick</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
function practicePage(host,url,title,tab,ctx){
  const {api,state,save,escape,button}=ctx;
  const record=state.problemWork[url]??={title};
  const slug=new URL(url).pathname.split("/").filter(Boolean).pop();
  const meta=catalog.find(p=>p.slug===slug);
  const custom=Object.values(state.customLinks).flat().find(p=>p.url===url);
  const tabs=["Question","My attempt","Hints","Solutions","Playground","Review"];
  const flag=(key,label,value)=>'<label class="work-check"><input type="checkbox" data-flag="'+key+'" '+(value?'checked':'')+'>'+label+'</label>';
  host.innerHTML='<section class="panel work-head"><small>'+escape(meta?[meta.category,meta.difficulty].join(" · "):"Practice problem")+'</small><h2>'+escape(title)+'</h2><div class="row">'+flag("solved","Solved",state.reviewed[url])+flag("revision","Needs revision",record.revision)+flag("saved","Saved",record.saved)+flag("read","Read solution",record.read)+'</div></section><div class="section-nav">'+tabs.map(t=>button(t,"nav",problemRoute(url,title,t),t===tab?"active":"")).join("")+'</div><section class="panel work-body"></section>';
  const body=host.querySelector(".work-body");
  host.querySelectorAll("[data-flag]").forEach(input=>input.onchange=()=>{
    if(input.dataset.flag==="solved")state.reviewed[url]=input.checked;
    else record[input.dataset.flag]=input.checked;
    save();
  });
  if(tab==="Playground")playground(body,ctx,url);
  else if(tab==="Review"){
    body.innerHTML='<h3>Rate this attempt</h3><div class="row">'+["Independent","Used a hint","Read solution"].map(r=>'<button data-rating="'+r+'">'+r+'</button>').join("")+'</div><p data-due></p><form><label>Mistake category<input name="tag" required placeholder="Off-by-one"></label><label>Correction and example<textarea name="text" required></textarea></label><button>Save mistake</button></form><p role="status"></p><button data-variant>Generate practice variant</button>';
    const due=()=>{const r=state.studio.recall[url];body.querySelector("[data-due]").textContent=r?"Next recall: "+r.due+" · "+r.rating:"";};
    due();body.querySelectorAll("[data-rating]").forEach(b=>b.onclick=()=>{recordRecall(state,url,title,b.dataset.rating);save();due();});
    body.querySelector("form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);state.studio.mistakes.push({id:crypto.randomUUID(),title,route:problemRoute(url,title),tag:f.get("tag"),text:f.get("text")});recordRecall(state,url,title,"Used a hint");save();due();e.target.reset();body.querySelector("[role=status]").textContent="Mistake saved and recall scheduled.";};
    body.querySelector("[data-variant]").onclick=()=>ctx.tutor.open("Create a clearly labelled practice variant","Create a practice variant of "+title+" by changing one constraint. Explain the new input and expected output.");
  }else if(tab==="My attempt"){
    body.innerHTML='<label>Approach, code or test cases<textarea id="scratch" spellcheck="false" placeholder="Write your attempt here…"></textarea></label><small>Saved on this device</small>';
    const scratch=body.querySelector("textarea");
    scratch.value=record.attempt||"";
    body.insertAdjacentHTML("beforeend",button("Run code in playground","nav",problemRoute(url,title,"Playground")));
    scratch.oninput=()=>{record.attempt=scratch.value;save();};
  }else if(tab==="Solutions"){
    body.id="solution-host";
    showSolution(body,url,title,ctx).catch(e=>body.textContent=e.message);
  }else if(tab==="Hints"){
    body.innerHTML='<h3>Before you look at a solution</h3><p>Write a small input and its expected result. Which piece of work would a straightforward implementation repeat?</p><details><summary>Reveal an approach hint</summary><p>Loading hint…</p></details>';
    const target=body.querySelector("details p");
    api.solution(url).then(data=>{
      const methods=(data.collection||data.reference||data.draft)?.methods;
      target.textContent=methods?.length?"Explore "+methods[methods.length-1].name+". Which information would you need to maintain at each step?":"Trace your smallest example, then try a boundary case that changes the result.";
    }).catch(()=>target.textContent="Trace the input one operation at a time.");
  }else{
    body.innerHTML='<h3>Question</h3><p class="problem-brief"></p>'+button("Start my attempt","nav",problemRoute(url,title,"My attempt"),"primary")+' '+button("Open original problem","platform-result",url)+' <button data-full>Display full question</button><pre class="full-question" hidden></pre>';
    body.querySelector(".problem-brief").textContent=custom?.statement||briefs[slug]||record.statement||"Open the original exercise for its requirements, or load the full question here.";
    body.querySelector("[data-full]").onclick=async()=>{
      const box=body.querySelector("pre");
      box.hidden=false;box.textContent="Loading question…";
      try {const statement=custom?.statement||record.statement||await api.statement(url);
        box.textContent=statement||"Open the original problem to see its full statement.";
        if(statement&&!record.statement){record.statement=statement;save();}
      }catch{box.textContent="The provider is unavailable. You can still use your saved attempt.";}
    };
  }
}
~~~
