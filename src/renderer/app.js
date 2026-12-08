import {initializeTools,mountTutor} from "./study-assistant.js";
import {studio,showTool} from "./study-studio.js";
import {playground} from "./playground.js";
import {mergeWorkspace} from "./workspace-tools.js";
import {problemRoute,practicePage,nextProblem,workList} from "./practice-workspace.js";
import {pickerMarkup,bindPicker} from "./model-picker.js";
import {setupGuide} from "./tour.js";

import {neetcodeView,filterProblems,selectStatus,selectLevel,catalogPosition,restoreCatalog,selectCategory,accuracyView} from "./neetcode.js";
import {practiceView,exercises} from "./practice.js";
import {showSolution} from "./solution-page.js";
import { chapters, studyUnit } from "./chapters.js";
import { platforms, platformHome } from "./platforms.js";
import "../styles/style.css";
import "../styles/world.css";
import "../styles/study-update.css";
import "../styles/workspace.css";
import { sceneSignal } from "./companions.js";
import { paint, themeSettings } from "./worlds.js";
import { patterns as dsa, library, upgrade, studyView } from "./study.js";
import { months, patterns, sources, dateKey, seed } from "./curriculum.js";
import { arrays, tracks } from "./tracks.js";
const $ = (s) => document.querySelector(s),
  api = window.journey;
const escape = (v) =>
  String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const baseline = seed();
let state = upgrade((await api.load()) || baseline, baseline),
  group = "CS fundamentals",
  selected = library.findIndex((s) => s.name === tracks[group][0]),
  concept = "",
  today = dateKey(new Date()),
  day = today,
  month = 0,
  editId,
  webURL = "",
  stack = ["Today"],
  pos = 0;
let platformURL = "",
  platformName = "",
  platformRequest = 0;
let currentTheme =
  (state.preferences.themeMode === "start"
    ? null
    : state.preferences.lastTheme) ||
  state.preferences.defaultTheme ||
  "Journey";
state.practice??={item:0,records:{},interview:false};
const drillRecord=()=>state.practice.records[exercises[state.practice.item][1]]??={};
state.problemWork ??= {};
initializeTools(state);
let tutor;
const thinScreen=matchMedia("(max-width:1050px)");
const destinations = [["Today","Today"],["Learn","resume-learn"],["Practice","NeetCode 150"],["Plan","Planner"],["Progress","Progress"]];
const practiceTabs=[["NeetCode 150","NeetCode 150"],["DSA chapters","DSA chapters"],["Interview drills","Interview Practice"],["Saved problems","Saved problems"],["Playground","Playground"],["Platforms","Practice Platforms"]];
const planTabs=[["Week","Planner"],["Roadmap","Roadmap"]];
const positions=[];
function rememberPosition(){
  positions[pos]={y:window.scrollY,catalog:catalogPosition(),month,day};
}
function restorePosition(){
  const snapshot=positions[pos];
  if(snapshot){restoreCatalog(snapshot.catalog);day=snapshot.day;month=snapshot.month;}
  render();window.scrollTo(0,snapshot?.y||0);
}
function sectionNav(tabs,current){
  return '<div class="section-nav">'+tabs.map(([label,route])=>button(label,"nav",route,route===current?"active":"")).join("")+'</div>';
}
function nextLesson(){
  if(state.preferences.lastLesson)return state.preferences.lastLesson;
  const index=library.findIndex(s=>s.name==="JDBC");
  const grp=Object.keys(tracks).find(k=>tracks[k].includes("JDBC"));
  return studyRoute(grp,index,library[index].concepts[0].name);
}
function startTask(t){
  if(t.url)return nav(problemRoute(t.url,t.title.replace(/^(Retry|Solve) · /,"")));
  if(t.pattern!==undefined){
    const unit=studyUnit(t.pattern);
    return nav(studyRoute("DSA practice",t.pattern,unit.concepts.find(c=>t.title.includes(c))||unit.concepts[0]));
  }
  if(t.track==="DSA")return nav(studyRoute("DSA practice",-1));
  const text=(t.track+" "+t.title).toLowerCase();
  const score=(name)=>name.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&text.includes(w)).length;
  const knownTrack=Object.values(tracks).flat().some(name=>text.includes(name.toLowerCase()));
  if(!knownTrack)return nav("task/"+t.id);
  const ranked=library.flatMap((subject,i)=>subject.concepts.map(c=>({subject,i,c,rank:score(subject.name)*2+score(c.name)}))).sort((a,b)=>b.rank-a.rank);
  if(ranked[0]?.rank){const {subject,i,c}=ranked[0];return nav(studyRoute(Object.keys(tracks).find(k=>tracks[k].includes(subject.name)),i,c.name));}
  return nav("task/"+t.id);
}
function todayPage(){
  const tasks=state.tasks.filter(t=>t.date===today), next=tasks.find(t=>!t.done);
  const late=state.tasks.filter(t=>t.date<today&&!t.done);
  const hero=panel('<small>'+escape(fmt(today))+'</small><h2>'+escape(next?.title||"Resume your learning")+'</h2><p>'+escape(next?next.track+" · "+next.min+" min":"Continue from your last lesson.")+'</p>'+
    (next?button("Continue studying","start-task",next.id,"primary"):button("Continue chapter","nav",nextLesson(),"primary"))+
    (state.preferences.lastLesson&&next?" "+button("Resume last lesson","nav",nextLesson()):"")+
    '<div class="focus-line"><span class="clock"></span>'+button(state.end?"Reset timer":"Start focus timer","timer")+'</div>',"today-hero");
  const overdue=late.length?'<details class="panel"><summary>Earlier unfinished tasks ('+late.length+')</summary>'+late.map(t=>'<div class="row"><span>'+escape(t.title)+'</span>'+button("Move to today · +"+t.min+" min","move-today",t.id)+'</div>').join("")+'</details>':"";
  const due=Object.values(state.studio.recall).filter(r=>r.due<=today).length;
  return hero+(due?panel(button("Review "+due+" due problems","tool","Revision")):"")+panel(controls()+rows(tasks))+overdue;
}
const fmt = (d) =>
  new Date(d + "T12:00:00").toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
function shift(d, n) {
  const t = new Date(d + "T12:00:00");
  t.setDate(t.getDate() + n);
  return dateKey(t);
}
function save() {
  return api.save(state).catch((e) => alert("Saving failed: " + e.message));
}
await save();
function button(label, act, arg = "", cls = "") {
  return (
    '<button class="' +
    cls +
    '" data-act="' +
    act +
    '" data-arg="' +
    escape(arg) +
    '">' +
    escape(label) +
    "</button>"
  );
}
function studyRoute(g = group, i = selected, c = "") {
  return "study/" + JSON.stringify([g, i, c]);
}
let curtainTimer;
function drawCurtain() {
  if (
    !state.preferences.motion ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return false;
  const cloth = $("#curtain");
  cloth.classList.remove("playing");
  void cloth.offsetWidth;
  cloth.classList.add("playing");
  return true;
}
function nav(page) {
  if (page === "Study Library") page = studyRoute();
  if(page==="resume-learn")page=state.preferences.lastLesson||studyRoute();
  clearTimeout(curtainTimer);
  const from = stack[pos];
  rememberPosition();
  if (from !== page) {
    stack.splice(++pos);
    positions.splice(pos);
    stack.push(page);
  }
  const dest = page.startsWith("study/") ? JSON.parse(page.slice(6)) : null;
  const origin = from.startsWith("study/") ? JSON.parse(from.slice(6)) : null;
  if (
    dest &&
    (!origin || origin[0] !== dest[0] || origin[1] !== dest[1]) &&
    drawCurtain()
  ) {
    api.browserAction("hide");
    render();
  } else render();
  if(from!==page)window.scrollTo(0,0);
}
function rows(tasks) {
  return (
    tasks
      .map(
        (t) =>
          '<div class="task ' +
          (t.done ? "done" : "") +
          '"><input type="checkbox" aria-label="Complete ' +
          escape(t.title) +
          '" data-act="complete" data-arg="' +
          escape(t.id) +
          '" ' +
          (t.done ? "checked" : "") +
          "><div><strong>" +
          escape(t.title) +
          "</strong><small>" +
          escape(t.track) +
          " · " +
          t.min +
          " min · " +
          fmt(t.date) +
          "</small></div>" +
          button("Start","start-task",t.id) +
          button("Reschedule", "edit", t.id) +
          button("Delete", "delete", t.id) +
          "</div>",
      )
      .join("") || '<p class="muted">No tasks scheduled.</p>'
  );
}
function controls() {
  return (
    '<div class="row spread"><h2>Study tasks</h2>' +
    button("+ Add task", "add", "", "primary") +
    "</div>"
  );
}
function panel(content, extra = "") {
  return '<section class="panel ' + extra + '">' + content + "</section>";
}
function roadmap() {
  const m = months[month];
  const start = dateKey(new Date(2026, 11 + month, 6)),
    end = dateKey(new Date(2026, 12 + month, 6));
  const scheduled = state.tasks.filter((t) => t.date >= start && t.date < end);
  const completed = scheduled.filter((t) => t.done).length;
  const readings = [
    ["SQL", "JDBC", "DBMS"],
    ["Java", "Spring Boot"],
    ["Docker", "DevOps and CI/CD", "Low-level design (LLD)"],
    ["High-level system design (HLD)", "Kubernetes"],
    ["Java", "SQL", "Spring Boot"],
    ["DBMS", "Spring Boot"],
    ["Docker", "DevOps and CI/CD"],
    ["Kubernetes"],
    ["AWS cloud architecture"],
    ["High-level system design (HLD)", "Observability and reliability"],
    ["Low-level design (LLD)", "DevOps and CI/CD"],
    ["Verbal ability", "Logical reasoning"],
  ];
  return (
    '<p class="muted">Select a month to view its goal, subjects and study tasks.</p>' +
    panel(
      '<div class="row">' +
        months
          .map((_, i) =>
            button("M" + (i + 1), "month", i, i === month ? "chosen" : ""),
          )
          .join("") +
        "</div><h2>" +
        m[0] +
        "</h2><p>" +
        m[1] +
        "</p><p>" +
        completed +
        " of " +
        scheduled.length +
        ' study tasks completed<progress aria-label="Month completion" value="' +
        completed +
        '" max="' +
        (scheduled.length || 1) +
        '"></progress>' +
        "</p>" +
        '<div class="row">' +
        button("DSA · " + dsa[month].name, "pattern", month) +
        readings[month].map((name) => button(name, "subject", name)).join("") +
        "</div><h3>Plan a study task</h3>" +
        m[2]
          .split("|")
          .map((t) => button(t + " +", "topic", t))
          .join(" "),
    )
  );
}
function progress() {
  const days = Array.from({ length: 7 }, (_, i) => shift(day, i - 6));
  const minutes = (d) =>
    state.tasks
      .filter((t) => t.done && t.date === d)
      .reduce((n, t) => n + t.min, 0);
  const max = Math.max(1, ...days.map(minutes));
  return (
    panel(
      "<h2>Solved problems by chapter</h2>" +
        chapters
          .map((pattern, i) => {
            const problems = [
              ...new Map(
                [
                  ...pattern.problems,
                  ...(state.customLinks[pattern.name] || []),
                ].map((p) => [p.url, p]),
              ).values(),
            ];
            const done = problems.filter((p) => state.reviewed[p.url]).length;
            return (
              '<div class="pattern-progress">' +
              button(pattern.name, "pattern", -i - 1) +
              '<progress value="' +
              done +
              '" max="' +
              problems.length +
              '"></progress><span>' +
              done +
              " / " +
              problems.length +
              "</span></div>"
            );
          })
          .join(""),
    ) +
    panel(
      '<h2>Completed workload</h2><p>Estimated minutes for completed tasks, by scheduled day</p><div class="chart">' +
        days
          .map(
            (d) =>
              '<div class="bar">' +
              minutes(d) +
              '<i style="height:' +
              Math.max(2, (minutes(d) * 90) / max) +
              'px"></i>' +
              d.slice(5) +
              "</div>",
          )
          .join("") +
        "</div>",
    ) +
    panel(
      "<h2>Subject progress</h2>" +
        [...new Set(state.tasks.map((t) => t.track))]
          .map((s) => {
            const ts = state.tasks.filter((t) => t.track === s),
              n = ts.filter((t) => t.done).length;
            return (
              "<p>" +
              escape(s) +
              " · " +
              n +
              " / " +
              ts.length +
              '<progress value="' +
              n +
              '" max="' +
              ts.length +
              '"></progress></p>'
            );
          })
          .join(""),
    )
  );
}
function browser() {
  return (
    '<div class="row">' +
    button("← My Journey", "exit-viewer") +
    button("←", "webBack") +
    button("→", "webForward") +
    button("↻", "webReload") +
    '<input id="url" placeholder="Search the web or enter an address" value="' +
    escape(webURL) +
    '"><select id="engine"><option>DuckDuckGo</option><option>Bing</option></select>' +
    button("Go", "go") +
    button("Bookmark", "bookmark") +
    button("Library", "library") +
    '</div><div id="web" class="panel"><h2>Research library</h2><p>Choose a reference or enter a query to go online.</p>' +
    [...sources, ...state.bookmarks]
      .map(([name, url]) => button(name, "link", url))
      .join(" ") +
    "</div>"
  );
}
async function loadPlatform() {
  const frame = $("#platform-frame"),
    request = ++platformRequest;
  $("#platform-origin").textContent =
    platformName + " · " + new URL(platformURL).hostname;
  frame.textContent = "Opening " + platformName + "…";
  try {
    await api.platformLoad(platformURL);
    if (frame.isConnected && request === platformRequest) {
      await api.browserAction("show", bounds());
      frame.textContent = "";
    }
  } catch (error) {
    if (frame.isConnected && request === platformRequest)
      frame.textContent =
        "Could not open " + platformName + ". " + error.message;
  }
}
function exitViewer() {
  let i = pos - 1;
  while (i >= 0 && ["Platform viewer", "Web Research"].includes(stack[i])) i--;
  if (i >= 0) {
    pos = i;
    restorePosition();
  } else nav("Today");
}
api.onLeaveViewer(() => {
  if (document.body.classList.contains("viewer")) exitViewer();
});
function bounds() {
  const b = ($("#platform-frame") || $("#web")).getBoundingClientRect();
  return {
    x: Math.round(b.x),
    y: Math.round(b.y),
    width: Math.round(b.width),
    height: Math.round(b.height),
  };
}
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
function editor(t = { title: "", track: "DSA", date: day, min: 35 }) {
  editId = t.id;
  const f = $("form");
  for (const k of ["title", "track", "date", "min"]) f.elements[k].value = t[k];
  $("#tracks").innerHTML = [
    ...new Set([
      ...state.tasks.map((t) => t.track),
      "OS",
      "Networks",
      "Aptitude",
      "Verbal",
      "Logical reasoning",
    ]),
  ]
    .map((s) => '<option value="' + escape(s) + '">')
    .join("");
  f.elements.title.setAttribute("list", "patterns");
  $("dialog").showModal();
}
const dl = document.createElement("datalist");
dl.id = "patterns";
dl.innerHTML = dsa
  .map((s) => "<option>" + escape(s.name) + "</option>")
  .join("");
document.body.append(dl);
$("dialog").onclose = () => {
  if ($("dialog").returnValue !== "save") return;
  const f = $("form"),
    data = Object.fromEntries(new FormData(f));
  data.min = Number(data.min);
  if (editId)
    Object.assign(
      state.tasks.find((t) => t.id === editId),
      data,
    );
  else state.tasks.push({ ...data, id: crypto.randomUUID(), done: false });
  save();
  render();
};
async function browse(url) {
  if (!$("#web")) nav("Web Research");
  const target = /^https?:\/\//i.test(url)
    ? url
    : /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(url)
      ? "https://" + url
      : ($("#engine").value === "Bing"
          ? "https://www.bing.com/search?q="
          : "https://duckduckgo.com/?q=") + encodeURIComponent(url);
  await api.browse(target, bounds());
  webURL = target;
}
api.onAddress((url) => {
  if ($("#platform-frame")) {
    $("#platform-origin").textContent =
      platformName + " · " + new URL(url).hostname;
    return;
  }
  webURL = url;
  if ($("#url")) $("#url").value = url;
});
function tick() {
  const el = $(".clock");
  if (el) {
    const s = state.end
      ? Math.max(0, Math.ceil((state.end - Date.now()) / 1000))
      : state.preferences.focus * 60;
    el.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
}
setInterval(tick, 1000);
document.onclick = async (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const a = b.dataset.act,
    v = b.dataset.arg,
    t = state.tasks.find((t) => t.id === v);
  try {
    switch (a) {
      case "tool":showTool(v);return nav("Study tools");
      case "tutor":return tutor.open();
      case "nav":
        $("#search").value = "";
        return nav(v);
      case "complete":
        t.done = b.type==="checkbox"?b.checked:!t.done;
        if (t.done) sceneSignal();
        break;
      case "open-problem":return nav(problemRoute(...JSON.parse(v)));
      case "start-task":return startTask(t);
      case "move-today":t.date=today;await save();return render();
      case "solution":return nav("solution/"+v);
      case "reveal":drillRecord().reveal=true;await save();return render();
      case "drill-item":state.practice.item=Number(v);await save();return render();
      case "lesson":
        return nav(studyRoute(group, selected, v));
      case "exit-viewer":
        return exitViewer();
      case "platform":
        platformName = v;
        platformURL = platforms[v];
        return nav("Platform viewer");
      case "platform-result":
        platformURL = v;
        platformName = new URL(v).hostname;
        return nav("Platform viewer");
      case "pattern":
        group = "DSA practice";
        selected = Number(v);
        return nav("Study Library");
      case "subject":
        group = Object.keys(tracks).find((k) => tracks[k].includes(v));
        selected = library.findIndex((s) => s.name === v);
        return nav("Study Library");
      case "group":
        group = v;
        selected =
          v === "DSA practice"
            ? -1
            : library.findIndex((s) => s.name === tracks[v][0]);
        return render();
      case "nc-done": state.reviewed[v]=b.checked; await save(); return render();
      case "review":
        state.reviewed[v] = b.checked;
        if (b.closest(".problem")) {
          const meter = $(".solve-progress");
          const done = $("article").querySelectorAll(
            ".problem input:checked",
          ).length;
          if (meter && concept) {
            meter.querySelector("progress").value = done;
            meter.querySelector("strong").textContent =
              done + " / " + meter.querySelector("progress").max + " solved";
          } else render();
        }
        if (b.checked) sceneSignal();
        await save();
        return;
      case "attach":
        $("#course").reset();
        $("#course-dialog").showModal();
        return;
      case "edit":
        return editor(t);
      case "add":
        return editor();
      case "topic":
        return editor({
          title: v,
          date: day,
          track: months[month][0],
          min: 45,
        });
      case "delete":
        if (confirm("Delete this study task?"))
          state.tasks = state.tasks.filter((x) => x !== t);
        break;
      case "month":
        month = Number(v);
        return render();
      case "day":
        day = v;
        return render();
      case "week":
        day = shift(day, Number(v));
        return render();
      case "timer":
        state.end = state.end
          ? 0
          : Date.now() + state.preferences.focus * 60000;
        break;
      case "go":
        if ($("#url").value.trim()) await browse($("#url").value.trim());
        return;
      case "library":
        webURL = "";
        return render();
      case "link":
        if (
          group === "DSA practice" &&
          stack[pos].startsWith("study/") &&
          new URL(v).hostname === "leetcode.com"
        ) {
          platformURL = v;
          platformName = "LeetCode";
          return nav("Platform viewer");
        }
        await browse(v);
        return;
      case "bookmark":
        if (webURL && !state.bookmarks.some((x) => x[1] === webURL)) {
          state.bookmarks.push([new URL(webURL).hostname, webURL]);
          await save();
        }
        return;
      case "webBack":
      case "webForward":
      case "webReload":
        return api.browserAction(a.slice(3).toLowerCase());
      case "backup":
        return api.backup();
    }
    await save();
    render();
  } catch (err) {
    alert(err.message);
  }
};
$("#back").onclick = () => {
  if (pos) {
    rememberPosition();
    pos--;
    $("#search").value = "";
    restorePosition();
  }
};
$("#forward").onclick = () => {
  if (pos < stack.length - 1) {
    rememberPosition();
    pos++;
    $("#search").value = "";
    restorePosition();
  }
};
document.oninput = (e) => {
 if(e.target.id==="nc-query")return filterProblems(e.target.value);
 if(["attempt","mistake"].includes(e.target.id)){drillRecord()[e.target.id]=e.target.value;save()}
  if (e.target.id === "search") render();
  if (e.target.id === "notes") {
    state.notes = e.target.value;
    save();
  }
};
document.onchange = (e) => {
 if(e.target.id==="nc-level")return selectLevel(e.target.value);
 if(e.target.id==="nc-status")return selectStatus(e.target.value);
 if(e.target.id==="nc-category"){selectCategory(e.target.value);return render();}
 if(["drill","blind","outcome"].includes(e.target.id)){if(e.target.id==="drill")state.practice.item=Number(e.target.value);if(e.target.id==="blind")state.practice.interview=e.target.checked;if(e.target.id==="outcome")drillRecord().outcome=e.target.value;save();render();return;}
  if (e.target.id === "subject-picker" && e.target.value) {
    $("#search").value = "";
    nav(e.target.value);
    return;
  }
  if (e.target.id === "study-select") {
    selected = Number(e.target.value);
    render();
  }
  if (
    ["sceneDensity","readingPreset","themeMode", "defaultTheme", "scenes", "ambientLoop", "reactive", "sceneSize"].includes(
      e.target.id,
    )
  ) {
    state.preferences[e.target.id] =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    save();
    render();
    return;
  }
  if (e.target.id === "focus") state.preferences.focus = Number(e.target.value);
  if (e.target.id === "motion") state.preferences.motion = e.target.checked;
  if (e.target.id === "preferredEngine")
    state.preferences.engine = e.target.value;
  if (["focus", "motion", "preferredEngine"].includes(e.target.id)) {
    save();
    render();
  }
  if (e.target.id === "date" && e.target.value) {
    day = e.target.value;
    render();
  }
};
document.onkeydown = (e) => {
  if (e.key === "Escape" && document.body.classList.contains("viewer"))
    return exitViewer();
  if (e.target.id === "url" && e.key === "Enter")
    document.querySelector('[data-act="go"]').click();
};
window.onresize = () => {
  if ($("#web") || $("#platform-frame")) api.browserAction("resize", bounds());
};
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "lookup") return;
  e.preventDefault();
  const result = $("#lookup-results"),
    values = new FormData(e.target);
  result.textContent = "Searching…";
  try {
    const rows = await api.lookup(values.get("provider"), values.get("query"));
    result.innerHTML =
      rows.map((r) => button(r.name, "platform-result", r.url)).join(" ") ||
      "No matching results.";
  } catch (error) {
    result.textContent =
      "Lookup unavailable. Open the platform above or try again later. " +
      error.message;
  }
});
$("#course").onsubmit = async (event) => {
  event.preventDefault();
  const form = new FormData(event.target),
    url = new URL(form.get("url"));
  if (url.protocol !== "https:") return;
  const links = (state.customLinks[studyUnit(selected).name] ??= []);
  if (!links.some((p) => p.url === url.href))
    links.push({ title: form.get("name"), url: url.href,statement:form.get("statement")||"" });
  await save();
  $("#course-dialog").close();
  if(form.get("statement")||url.hostname==="leetcode.com"){
    nav(problemRoute(url.href,form.get("name")));
    api.generateSolution(url.href,form.get("name"),form.get("statement")||"",state.preferences.ollamaModel).then(()=>{if(stack[pos]==="solution/"+JSON.stringify([url.href,form.get("name")]))render()}).catch(e=>{const msg=$("#generation-status");if(msg)msg.textContent=e.message});
  }else render();
};
tutor=mountTutor({state,api,save,nav,current:()=>stack[pos],library,tracks});
$("#cancel-course").onclick = () => $("#course-dialog").close();
render();
drawCurtain();

setupGuide({nav,state,save,capture:()=>{
  rememberPosition();
  const history=stack.slice(), savedPositions=positions.slice(), position=pos, search=$("#search").value;
  $("#search").value="";
  return ()=>{
    clearTimeout(curtainTimer);
    stack.splice(0,stack.length,...history);
    pos=position;positions.splice(0,positions.length,...savedPositions);
    $("#search").value=search;
    restorePosition();
  };
}});
