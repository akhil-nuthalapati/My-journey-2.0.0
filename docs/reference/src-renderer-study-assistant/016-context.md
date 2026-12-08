# context

[Module](README.md) · [Source at line 47](../../../src/renderer/study-assistant.js#L47)

Coordinates <code>current</code>, <code>document.querySelector</code>, <code>route.startsWith</code>, <code>JSON.parse</code> inside mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>current</code>, <code>document.querySelector</code>, <code>route.startsWith</code>, <code>JSON.parse</code>, <code>route.slice</code>, <code>article.querySelector</code>, <code>article.innerText.slice</code>, <code>attempt.slice</code>, <code>sources.push</code>, <code>state.tasks.filter(t=&gt;!t.done&amp;&amp;t.date&gt;=recallDate(0)).slice(0,12).map(t=&gt;t…</code>, <code>state.tasks.filter(t=&gt;!t.done&amp;&amp;t.date&gt;=recallDate(0)).slice(0,12).map</code>, <code>state.tasks.filter(t=&gt;!t.done&amp;&amp;t.date&gt;=recallDate(0)).slice</code> (additional operations appear in the source below).

**Assignments** <code>route</code>, <code>sources</code>, <code>input.type</code>, <code>input.checked</code>, <code>label.className</code>, <code>link.textContent</code>, <code>link.onclick</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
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
~~~
