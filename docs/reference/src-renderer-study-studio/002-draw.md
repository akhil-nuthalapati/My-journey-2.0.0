# draw

[Module](README.md) · [Source at line 10](../../../src/renderer/study-studio.js#L10)

Coordinates <code>clearInterval</code>, <code>tabs.map(t=&gt;'&lt;button data-tab="'+t+'" class="'+(section===t?"active":"")+'…</code>, <code>tabs.map</code>, <code>host.querySelectorAll("[data-tab]").forEach</code> inside studio.

**Inputs** No explicit parameters.

**Enclosing function** <code>studio</code>

**Calls** <code>clearInterval</code>, <code>tabs.map(t=&gt;'&lt;button data-tab="'+t+'" class="'+(section===t?"active":"")+'…</code>, <code>tabs.map</code>, <code>host.querySelectorAll("[data-tab]").forEach</code>, <code>host.querySelectorAll</code>, <code>host.querySelector</code>, <code>Object.entries(s.recall).sort</code>, <code>Object.entries</code>, <code>rows.map(([url,r])=&gt;'&lt;div class="row"&gt;'+routeButton(r.title,problemRoute(u…</code>, <code>rows.map</code>, <code>s.mistakes.slice().reverse().map(m=&gt;'&lt;section&gt;&lt;h3&gt;'+escape(m.tag)+'&lt;/h3&gt;'+…</code>, <code>s.mistakes.slice().reverse().map</code> (additional operations appear in the source below).

**Assignments** <code>host.innerHTML</code>, <code>b.innerHTML</code>, <code>q("input").oninput</code>, <code>q("[data-undo]").disabled</code>, <code>q("[data-undo]").onclick</code>, <code>q("[data-preview]").onclick</code>, <code>q("form").onsubmit</code>, <code>q("textarea").value</code>, <code>q("textarea").oninput</code>, <code>q("[data-answer]").onclick</code>, <code>timer</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
function draw(){
    clearInterval(timer);
    host.innerHTML='<div class="section-nav">'+tabs.map(t=>'<button data-tab="'+t+'" class="'+(section===t?"active":"")+'">'+t+'</button>').join("")+'</div><section class="panel studio-body"></section>';
    host.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{section=b.dataset.tab;draw();});
    const b=host.querySelector(".studio-body");const q=k=>b.querySelector(k);
    const routeButton=(title,route)=>'<button data-route="'+escape(route)+'">'+escape(title)+'</button>';
    if(section==="Revision"){
      const rows=Object.entries(s.recall).sort((a,b)=>a[1].due.localeCompare(b[1].due));
      b.innerHTML='<h2>Recall queue</h2>'+ (rows.map(([url,r])=>'<div class="row">'+routeButton(r.title,problemRoute(url,r.title,"My attempt"))+'<span>'+escape(r.rating)+' · '+(r.due<=today?'Due now':'Due '+escape(r.due))+'</span></div>').join("")||'<p>Rate a practice problem after attempting it to schedule recall.</p>');
    }else if(section==="Mistakes"){
      b.innerHTML='<h2>Mistake notebook</h2>'+(s.mistakes.slice().reverse().map(m=>'<section><h3>'+escape(m.tag)+'</h3>'+routeButton(m.title,m.route)+'<p>'+escape(m.text)+'</p></section>').join("")||'<p>On a problem, open Review and save a mistake with its correction.</p>');
    }else if(section==="Search"){
      b.innerHTML='<h2>Search your knowledge</h2><input aria-label="Search lessons and personal work" type="search"><div data-hits></div>';
      const index=makeIndex(state,library,tracks);
      q("input").oninput=()=>{q("[data-hits]").replaceChildren();for(const r of findPassages(index,q("input").value)){const el=document.createElement("div"),btn=document.createElement("button"),text=document.createElement("p");btn.textContent=r.title;btn.onclick=()=>nav(r.route);text.textContent=r.text.slice(0,220);el.append(btn,text);q("[data-hits]").append(el);}};
    }else if(section==="Mastery"){
      b.innerHTML='<h2>Concept mastery</h2>'+ (Object.entries(s.mastery).map(([route,r])=>'<div class="row">'+routeButton(r.title,route)+'<span>'+escape(r.level)+'</span></div>').join("")||'<p>Open any concept in Learn and record what you can do independently.</p>');
    }else if(section==="Plan repair"){
      b.innerHTML='<h2>Repair the next seven days</h2><label>Daily study budget in minutes<input type="number" min="1" max="1440" value="120"></label><label>Strategy<select><option>Fill available time</option><option>Spread one overdue task per day</option></select></label><button data-preview>Preview moves</button><div data-preview-list></div><button data-undo>Undo last repair</button>';
      q("[data-undo]").disabled=!s.lastRepair?.length;
      q("[data-undo]").onclick=()=>{for(const m of s.lastRepair){const t=state.tasks.find(t=>t.id===m.id);if(t&&!t.done&&t.date===m.to)t.date=m.from;}s.lastRepair=[];save();draw();};
      q("[data-preview]").onclick=()=>{
        const minutes=Number(q("input").value);if(!Number.isInteger(minutes)||minutes<1||minutes>1440)return q("input").reportValidity();
        const {moves,unplaced}=previewRepair(state.tasks,today,minutes,q("select").selectedIndex===1);
        const target=q("[data-preview-list]");target.innerHTML=moves.map(m=>'<p>'+escape(m.title)+' · '+m.from+' → '+m.to+(m.from<"2027-05-06" && m.to>="2027-05-06"?" · crosses the five-month checkpoint":"")+'</p>').join("")+'<p>'+unplaced.length+' tasks exceed the available time this week.</p>'+ (moves.length?'<button>Apply these moves</button>':'<p>No moves to apply.</p>');
        if(moves.length)target.querySelector("button").onclick=()=>{s.lastRepair=moves.filter(m=>{const t=state.tasks.find(t=>t.id===m.id);if(!t||t.done||t.date!==m.from)return false;t.date=m.to;return true;});save();draw();};
      };
    }else if(section==="Portfolio"){
      b.innerHTML='<h2>Project evidence</h2><form><label>Project or milestone<input required name="title"></label><label>Evidence, repository links and decisions<textarea required name="evidence"></textarea></label><label>Optional screenshot or text report (up to 1 MiB)<input type="file" name="artifact" accept="image/png,image/jpeg,text/plain,text/markdown"></label><button>Add evidence</button><p data-file-error role="status"></p></form>'+s.projects.map((p,i)=>'<section><h3>'+escape(p.title)+'</h3><p>'+escape(p.evidence)+'</p>'+(p.artifact?'<details><summary>'+escape(p.artifact.name)+'</summary>'+(p.artifact.image?'<img class="evidence-image" alt="Project evidence" src="'+escape(p.artifact.image)+'">':'<pre>'+escape(p.artifact.text)+'</pre>')+'</details>':'')+'<button data-project="'+i+'">Prepare interview walkthrough</button></section>').join("");
      q("form").onsubmit=async e=>{
        e.preventDefault();const f=new FormData(e.target),file=f.get("artifact"),project={id:crypto.randomUUID(),title:f.get("title"),evidence:f.get("evidence")};
        if(file?.size){
          if(file.size>1048576){q("[data-file-error]").textContent="Choose a file under 1 MiB.";return;}
          if(["image/png","image/jpeg"].includes(file.type)){
            const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});
            project.artifact={name:file.name,image:data};
          }else project.artifact={name:file.name,text:await file.text()};
        }
        s.projects.push(project);await save();draw();
      };
      b.querySelectorAll("[data-project]").forEach(btn=>btn.onclick=()=>{const p=s.projects[+btn.dataset.project];tutor.open("Build a project walkthrough from my evidence",p.title+"\n"+p.evidence);});
    }else{
      const m=s.mocks.findLast(m=>!m.finished);
      b.innerHTML='<h2>Mock interview</h2>';
      if(!m){
        b.insertAdjacentHTML("beforeend",'<form><label>Role<input name="role" value="Java backend" required></label><label>Subject<select name="exercise">'+exercises.map((x,i)=>'<option value="'+i+'">'+escape(x[0])+'</option>').join("")+'</select></label><label>Minutes<input type="number" name="minutes" min="1" max="90" value="10" required></label><button>Begin interview</button></form>');
        q("form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);s.mocks.push({id:crypto.randomUUID(),role:f.get("role"),exercise:Number(f.get("exercise")),end:Date.now()+Number(f.get("minutes"))*60000,answers:[],draft:""});save();draw();};
      }else{
        const ex=exercises[m.exercise];b.insertAdjacentHTML("beforeend",'<p data-time></p><h3>'+escape(m.answers.length?ex[4]:ex[2])+'</h3><label>Your answer<textarea></textarea></label><button data-answer>'+ (m.answers.length?"Finish interview":"Submit and follow up")+'</button>');
        q("textarea").value=m.draft||"";q("textarea").oninput=e=>{m.draft=e.target.value;save();};
        const finish=()=>{m.finished=true;m.draft="";save();draw();};
        q("[data-answer]").onclick=()=>{if(!m.draft.trim())return;m.answers.push(m.draft);m.draft="";if(m.answers.length===2)finish();else {save();draw();}};
        const tick=()=>{if(!host.isConnected){clearInterval(timer);return;}const secs=Math.ceil((m.end-Date.now())/1000);if(secs<=0){if(m.draft)m.answers.push(m.draft);finish();}else q("[data-time]").textContent=Math.floor(secs/60)+"m "+secs%60+"s remaining";};
        timer=setInterval(tick,1000);if(m.end<=Date.now()){tick();return;}tick();
      }
      for(const m of s.mocks.filter(m=>m.finished).slice().reverse()){const ex=exercises[m.exercise];b.insertAdjacentHTML("beforeend",'<details><summary>'+escape(m.role+" · "+ex[1])+'</summary>'+m.answers.map((a,i)=>'<h4>'+escape(i?ex[4]:ex[2])+'</h4><p>'+escape(a)+'</p>').join("")+'<p>Reference rubric: '+escape(ex[3])+'</p><button data-feedback="'+escape(m.id)+'">Ask for transcript feedback</button></details>');}
      b.querySelectorAll("[data-feedback]").forEach(btn=>btn.onclick=()=>{const m=s.mocks.find(x=>x.id===btn.dataset.feedback),ex=exercises[m.exercise];tutor.open("Explain the solution","Review each answer against this rubric.\n"+[ex[2],m.answers[0],ex[4],m.answers[1],ex[3]].join("\n"));});
    }
    b.querySelectorAll("[data-route]").forEach(btn=>btn.onclick=()=>nav(btn.dataset.route));
  }
~~~
