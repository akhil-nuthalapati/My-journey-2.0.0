# render

[Module](README.md) · [Source at line 403](../../../src/renderer/app.js#L403)

Coordinates <code>api.browserAction</code>, <code>route.startsWith</code>, <code>document.body.classList.toggle</code>, <code>api.viewerMode</code>.

**Inputs** No explicit parameters.

**Calls** <code>api.browserAction</code>, <code>route.startsWith</code>, <code>document.body.classList.toggle</code>, <code>api.viewerMode</code>, <code>JSON.parse</code>, <code>route.slice</code>, <code>$</code>, <code>Object.entries(tracks)</code>, <code>Object.entries</code>, <code>studyRoute</code>, <code>practiceTabs.some</code>, <code>p.startsWith</code> (additional operations appear in the source below).

**Assignments** <code>[group, selected, concept]</code>, <code>picker.innerHTML</code>, <code>picker.value</code>, <code>$("#back").disabled</code>, <code>$("#forward").disabled</code>, <code>$("#crumb").textContent</code>, <code>$("nav").innerHTML</code>, <code>currentTheme</code>, <code>state.preferences.lastTheme</code>, <code>state.preferences.lastLesson</code>, <code>body</code>, <code>day</code> (additional operations appear in the source below).

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function render() {
  api.browserAction("hide");
  const route = stack[pos],
    studying = route.startsWith("study/");
  const p = studying ? "Study Library" : route.startsWith("work/")?"Problem workspace":route.startsWith("task/")?"Study task":route.startsWith("solution/")?"Problem solution":route;
  const viewing = p === "Platform viewer" || p === "Web Research";
  document.body.classList.toggle("viewer", viewing);
  api.viewerMode(viewing);
  if (studying) [group, selected, concept] = JSON.parse(route.slice(6));
  const picker = $("#subject-picker");
  if (!picker.options.length) {
    picker.innerHTML =
      '<option value="">Select subject…</option>' +
      Object.entries(tracks)
        .map(([g, names]) => {
          const entries =
            g === "DSA practice"
              ? chapters.map((item, i) => [item.name, -i - 1])
              : names.map((n) => [n, library.findIndex((s) => s.name === n)]);
          return (
            '<optgroup label="' +
            escape(g) +
            '">' +
            entries
              .map(
                ([n, i]) =>
                  '<option value="' +
                  escape(studyRoute(g, i)) +
                  '">' +
                  escape(n) +
                  "</option>",
              )
              .join("") +
            "</optgroup>"
          );
        })
        .join("");
  }
  picker.value = studying ? studyRoute() : "";
  $("#back").disabled = !pos;
  $("#forward").disabled = pos === stack.length - 1;
  $("#crumb").textContent = p;
  const mainPage = p==="Study Library"?"Learn":p==="Planner"||p==="Roadmap"?"Plan":p==="Accuracy lab"?"Progress":practiceTabs.some(([,r])=>r===p)||p.startsWith("Problem")?"Practice":p==="Study task"?"Today":p;
  const icons=["◷","▤","◇","▦","▥"];
  $("nav").innerHTML=destinations.map(([label,to],i)=>'<button data-act="nav" data-arg="'+to+'" aria-label="'+label+'" title="'+label+'" '+(label===mainPage?'class="active" aria-current="page"':'')+'><span aria-hidden="true">'+icons[i]+'</span><span>'+label+'</span></button>').join("");
  const q = $("#search").value.trim().toLowerCase();
  if (p === "Study Library" && !q) {
    const name = group === "DSA practice" ? "DSA" : library[selected]?.name;
    currentTheme =
      group === "DSA practice" || tracks[group]?.includes(name)
        ? name
        : tracks[group][0];
    if (state.preferences.lastTheme !== currentTheme) {
      state.preferences.lastTheme = currentTheme;
      save();
    }
  }
  if(studying && concept && state.preferences.lastLesson!==route){state.preferences.lastLesson=route;save();}
  const reading = state.preferences.readingPreset && (p.startsWith("Problem") || (studying && concept));
  const appearance = reading ? {...state.preferences, motion:false, ambientLoop:false, reactive:false, sceneSize:"large"} : state.preferences;
  paint(
    state.preferences.themeMode === "fixed"
      ? state.preferences.defaultTheme || "Journey"
      : currentTheme,
    appearance,
  );
  let body = "";
  if (q)
    body = panel(
      rows(
        state.tasks
          .filter((t) => (t.title + " " + t.track).toLowerCase().includes(q))
          .slice(0, 80),
      ),
    );
  else if (p === "Today") {
    day = today;
    body=todayPage();
  } else if (p === "Planner")
    body =
      '<div class="row">' +
      button("← Week", "week", -7) +
      '<input id="date" type="date" value="' +
      day +
      '">' +
      button("Week →", "week", 7) + button("Repair week","tool","Plan repair") +
      '</div><div class="week">' +
      Array.from({ length: 7 }, (_, i) => {
        let d = shift(day, i - new Date(day + "T12:00:00").getDay());
        return button(fmt(d)+" · "+state.tasks.filter(t=>t.date===d).reduce((n,t)=>n+t.min,0)+" min", "day", d, d === day ? "chosen" : "");
      }).join("") +
      "</div>" +
      panel(controls() + rows(state.tasks.filter((t) => t.date === day)));
  else if (p === "Roadmap") body = roadmap();
  else if (p === "Study Library")
    body = studyView({ group, selected, concept, state, button, escape })+(concept && nextProblem(state)?button("Practice next unsolved","nav",nextProblem(state)):"");
  else if (p === "Progress") body = panel("<h2>Needs revision</h2>"+(workList(state,"revision",button)||"<p>No problems marked for revision.</p>"))+panel("<h2>Study history</h2>"+(Object.entries(state.problemWork).filter(([u,r])=>r.attempt||r.read||state.reviewed[u]).map(([u,r])=>'<div class="row">'+button(r.title,"nav",problemRoute(u,r.title))+'<small>'+[r.attempt?"Attempt saved":"",r.read?"Read solution":"",state.reviewed[u]?"Solved":""].filter(Boolean).join(" · ")+"</small></div>").join("")||"<p>Your attempts and reading history will appear here.</p>"))+progress();
  else if (p === "Practice Platforms") body = platformHome(button);
  else if (p === "Platform viewer")
    body =
      '<div class="row">' +
      button("← My Journey", "exit-viewer") +
      button("Back", "webBack") +
      button("Forward", "webForward") +
      button("Reload", "webReload") +
      '<strong id="platform-origin"></strong></div><div id="platform-frame" aria-live="polite"></div>';
  else if (p === "Web Research") body = browser();
  else if(p==="Problem solution")body='<section class="panel" id="solution-host">Loading reference…</section>';
  else if(p==="NeetCode 150"){
    const next=nextProblem(state);
    body='<div class="practice-actions">'+(next?button("Practice next unsolved","nav",next,"primary"):"")+(state.preferences.lastAttempt?button("Continue last attempt","nav",state.preferences.lastAttempt):"")+'</div>'+neetcodeView(state,button,escape);
  }
  else if(p==="DSA chapters")body=panel("<h2>Choose a chapter</h2>"+chapters.map((c,i)=>button(c.name,"pattern",-i-1)).join(" "));
  else if(p==="Playground"||p==="Study tools")body='<div id="tool-host"></div>';
  else if(p==="Saved problems")body=panel(workList(state,"saved",button)||"<p>Your saved problems will appear here. Select Saved on a problem to add it.</p>");
  else if(p==="Problem workspace")body='<div id="work-host"></div>';
  else if(p==="Study task"){
    const t=state.tasks.find(t=>t.id===route.slice(5));
    body=t?panel("<h2>"+escape(t.title)+"</h2><p>"+escape(t.track)+" · "+t.min+" min</p>"+button(t.done?"Reopen task":"Mark done","complete",t.id)+" "+button("Reschedule","edit",t.id)):"<p>This task was removed.</p>";
  }
  else if(p==="Accuracy lab")body=accuracyView(escape);
  else if(p==="Interview Practice")body=practiceView(state,button,escape);
  else if (p === "Notes")
    body =
      '<textarea id="notes" aria-label="Study notes" placeholder="Write study notes…">' +
      escape(state.notes) +
      "</textarea>" +
      panel(
        "<h2>Saved resources</h2>" +
          state.bookmarks.map(([n, u]) => button(n, "link", u)).join(" "),
      );
  else
    body = panel(
      "<h2>Local workspace</h2><p>Your plan is saved on this device. Export a copy of your current data.</p>" +
        button("Export backup", "backup") + ' <button id="restore-backup">Restore backup…</button><div id="restore-preview"></div>' +
        "<h3>Preferences</h3><label>Focus session<select id=focus>" +
        [15, 25, 35, 45, 60]
          .map(
            (n) =>
              "<option " +
              (state.preferences.focus === n ? "selected" : "") +
              " value=" +
              n +
              ">" +
              n +
              " minutes</option>",
          )
          .join("") +
        "</select></label><label>Default search engine<select id=preferredEngine>" +
        ["DuckDuckGo", "Bing"]
          .map(
            (n) =>
              "<option " +
              (state.preferences.engine === n ? "selected" : "") +
              ">" +
              n +
              "</option>",
          )
          .join("") +
        "</select></label><label class=check><input id=motion type=checkbox " +
        (state.preferences.motion ? "checked" : "") +
        ">Enable motion</label>" +
        pickerMarkup() + themeSettings(state.preferences) +
        '<footer><p>My Journey 2.0.0</p><p>Developed by NVSA A25CSE372 <span aria-label="love" role="img">&#x2764;&#xFE0F;</span></p></footer>',
    );
  const tabs=practiceTabs.some(([,r])=>r===p)?practiceTabs:mainPage==="Plan"?planTabs:mainPage==="Progress"?[["Overview","Progress"],["Accuracy lab","Accuracy lab"]]:[];
  const heading=({"NeetCode 150":"Practice","Study Library":"Learn",Planner:"Plan",Roadmap:"Plan","Problem workspace":"Practice","Problem solution":"Solutions"})[p]||p;
  $("article").innerHTML =
    "<h1>" + escape(q ? "Task search" : heading) + "</h1>" + (!q&&tabs.length?sectionNav(tabs,p):"")+body;
  document.body.classList.toggle("still", !appearance.motion);
  if ($("#engine")) $("#engine").value = state.preferences.engine;
  if (
    appearance.motion &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    $("article").animate([{ opacity: 0.75 }, { opacity: 1 }], {
      duration: 190,
    });
  if ($("#platform-frame") && platformURL) loadPlatform();
  if ($("#web") && webURL) api.browserAction("research", bounds());
  if(p==="Settings" && !q) bindPicker($("article"),{api,state,save});
  if($(".chapter-outline") && thinScreen.matches)$(".chapter-outline").open=false;
  if($("#nc-query"))filterProblems();
  const ctx={state,api,save,escape,button,nav,library,tracks,today,tutor};
  if(tutor){if(viewing)tutor.hide();else tutor.sync();}
  if($("#tool-host")){if(p==="Playground")playground($("#tool-host"),ctx);else studio($("#tool-host"),ctx);}
  if(studying&&concept&&!q){
    const target=$(".reading-page"), label=document.createElement("label"),select=document.createElement("select");
    label.textContent="My mastery";["Unrated","Studied","Explained from memory","Applied independently"].forEach(l=>select.add(new Option(l,l)));
    select.value=state.studio.mastery[route]?.level||"Unrated";select.onchange=()=>{if(select.value==="Unrated")delete state.studio.mastery[route];else state.studio.mastery[route]={title:concept,level:select.value};save();};label.append(select);target.append(label);
  }
  if($("#restore-backup"))$("#restore-backup").onclick=async()=>{
    const target=$("#restore-preview");
    try{
      const raw=await api.readBackup();if(!raw)return;
      const incoming=upgrade(raw,baseline);
      target.innerHTML="<p>"+incoming.tasks.length+" tasks · "+(incoming.studio?.chats?.length||0)+" conversations. Merge keeps current records on conflicts. Replace overwrites this workspace; a recovery copy is saved first.</p><button data-restore-mode='merge'>Merge backup</button> <button data-restore-mode='replace'>Replace workspace</button> <button data-cancel>Cancel</button>";
      target.querySelector("[data-cancel]").onclick=()=>target.replaceChildren();
      target.querySelectorAll("[data-restore-mode]").forEach(btn=>btn.onclick=async()=>{try{if(tutor.isBusy())throw Error("Finish or stop the tutor reply before restoring a workspace.");
        const restored=btn.dataset.restoreMode==="merge"?mergeWorkspace(state,incoming):incoming;
        restored.practice??={item:0,records:{},interview:false};restored.problemWork??={};initializeTools(restored);
        await api.restoreWorkspace(restored);
        Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,restored);
        tutor.reset();currentTheme=state.preferences.lastTheme||state.preferences.defaultTheme||"Journey";
        stack=["Today"];pos=0;positions.length=0;$("#search").value="";render();}catch(e){target.textContent=e.message;}});
    }catch(e){target.textContent=e.message;}
  };
  if($("#work-host")){
    const [url,title,tab]=JSON.parse(route.slice(5));
    if(tab==="My attempt" && state.preferences.lastAttempt!==route){state.preferences.lastAttempt=route;save();}

    practicePage($("#work-host"),url,title,tab,ctx);
  }
  if(!$("#work-host") && $("#solution-host")){const h=$("#solution-host");showSolution(h,...JSON.parse(route.slice(9)),{api,button,escape,state,save}).catch(e=>h.textContent=e.message)}
  tick();
}
~~~
