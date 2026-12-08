// Run from the repository root. Parse first-party code, including nested handlers.
import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
import {parseAst} from "rollup/parseAst";
const root="docs/reference";
const modules={
  app:["Main workspace routes, task actions, dialogs, render cycle and navigation history.","today"],
  atmosphere:["Full-window decorative motifs respond to the active subject and motion settings.","settings"],
  chapters:["Independent chapters merge and deduplicate inherited exercises by problem URL.","learn"],
  companions:["Subject-specific SVG figures respond to pointer and focus events.","learn"],
  curriculum:["Defines monthly milestones, the dated task seed and source links.","roadmap"],
  desktop:["Owns the Electron window, protected IPC requests, SQLite row, external web views and file dialogs.","today"],
  "code-runner":["Compiles and runs a submitted program with isolated WSL processes and limits.","runner"],
  "dsa-library":["Offline DSA subject definitions, points, exercises and source URLs.","catalog"],
  forest:["Earlier optional WebGL forest rendering implementation; current screens use the 2D theme system.",null],
  "model-picker":["Model discovery, selection, hardware fit and setup controls.","models"],
  neetcode:["Searchable practice catalog, progress filters, saved view position and recorded verification evidence.","catalog"],
  "ollama-setup":["Estimates machine fit and manages user-initiated Ollama installation and model pulls.","models"],
  platforms:["Platform URLs and the practice launch/lookup interface.","platforms"],
  playground:["Builds the SQL or compiler editor, saves scripts and displays live execution results.","sql"],
  practice:["Interview drill catalog, response form and worked rubric.","drills"],
  "practice-workspace":["Routes a problem through question, attempt, hints, solutions, playground and review.","question"],
  preload:["Exposes the allowlisted Electron IPC methods and three event subscriptions to the local renderer.",null],
  "solution-page":["Displays editorial and generated methods in the selected language and requests new local drafts.","solution"],
  solutions:["Resolves offline editorial files, fetches statements and writes validated model drafts to disk.","solution"],
  "sql-worker":["Executes learner SQL against a fresh in-memory fixture and posts result sets or errors.","sql"],
  "study-assistant":["Retrieves local passages, assembles context, streams tutor text and schedules recall.","tutor"],
  "study-services":["Validates backup data, dispatches isolated code runs and streams or cancels tutor responses.","tutor"],
  "study-studio":["Revision, mistakes, search, mastery, repair previews, mock interviews and portfolio records.","recall"],
  study:["Upgrades old task data and renders chapters, concepts, lesson notes and questions.","learn"],
  "subject-library":["Backend and fundamentals lesson content, sources and completion prompts.","learn"],
  "systems-library":["Systems subject content, worked explanations, source links and questions.","learn"],
  tour:["Accessible walkthrough, next/back/skip controls and original-route restoration.","guide"],
  tracks:["Subject grouping, original array lessons and palette definitions.","learn"],
  "workspace-tools":["Preview and undo support for planning, and deterministic workspace merge rules.","repair"],
  worlds:["Applies the active subject palette, previews themes and configures ambient illustration.","settings"],
  "capture-docs":["Automates documentation screenshots in a disposable Electron profile.","today"],
  smoke:["Checks core flows and migration against a disposable study profile.",null],
  "test-study-tools":["Exercises both playgrounds, live Ollama, study tools and restore paths.",null],
  "verify-neetcode":["Compiles release fixtures and writes recorded Binary Search evidence.","accuracy"],
  "build-editorials":["Fetches Doocs articles and extracts paired implementations with attribution.","solution"],
  "import-neetcode":["Reads upstream NeetCode articles, pairs language methods and builds the local index.","catalog"],
  neetcode_extras:["Provides additional authored approaches used during the editorial import.","solution"],
  "document-reference":["Builds the offline source, function, IPC and corpus indexes from project files.",null]
};
const ipcPurpose={
  load:"Read workspace row 1 and parse the snapshot. Preserve the original JSON before a version-1 migration.",
  save:"Serialize the supplied workspace and upsert row 1 with a bound SQL parameter. Return the SQLite change count.",
  backup:"Ask for an export destination and write the workspace JSON if the learner selected a path.",
  readBackup:"Open the selected JSON backup, guard size, record shapes and URLs, and return validated data for the preview.",
  restoreWorkspace:"Write a timestamped recovery copy before replacing the persistent workspace snapshot.",
  viewerMode:"Enter native full screen for the viewer and restore the previous window state on exit.",
  browserAction:"Hide, show, resize, navigate or reload the currently attached native browser view.",
  platformLoad:"Load the platform URL into its isolated external view.",
  lookup:"Convert a GitHub repository query or LeetCode problem slug into a list of display names and URLs.",
  solution:"Resolve a problem URL into three independently available results: collection, reference and cached draft.",
  generateSolution:"Read the statement and selected model, request three paired methods, validate fields, then rename the draft cache file.",
  tutor:"Send selected passages and recent history to local Ollama, stream tokens and return the completed reply with its model.",
  stopTutor:"Abort the active chat request through its AbortController.",
  installOllama:"Run the Windows Package Manager install on request and offer the official download if winget is unavailable.",
  ollamaDownloadPage:"Open the official Windows Ollama download in the external browser.",
  pullRecommended:"Recheck hardware fit, then ask local Ollama to download the selected recommended model."
};
const purpose={
  rememberPosition:"Capture the current scroll position, catalog filters and calendar selection for Back/Forward.",
  restorePosition:"Reapply the stored filters and date, render the destination, then restore vertical scroll.",
  sectionNav:"Generate the local navigation for a workspace section and mark its current tab.",
  nextLesson:"Resolve the saved lesson route or select the initial JDBC concept for a new learner.",
  startTask:"Resolve a scheduled task into its exercise, subject concept or standalone task page.",
  todayPage:"Select unfinished work for today, display the focus clock, surface due recalls and list overdue tasks.",
  shift:"Offset a local calendar date by a number of days without treating it as a UTC midnight.",
  save:"Persist the current workspace snapshot through the preload bridge and surface save failures.",
  studyRoute:"Encode the subject group, chapter index and optional concept into a routable string.",
  drawCurtain:"Trigger a subject transition only when motion preferences permit it.",
  nav:"Push a destination onto the navigation stack and preserve the outgoing page state.",
  rows:"Render tracked tasks with completion, start, reschedule and delete controls.",
  roadmap:"Calculate the selected month’s goal, study subjects and completed task count.",
  progress:"Aggregate recent completed minutes and per-chapter solve counts for the progress screen.",
  exitViewer:"Walk back past browser routes and restore the previous application screen.",
  bounds:"Convert the active embedded-browser placeholder to integer native view coordinates.",
  editor:"Populate the task dialog with an existing task or new-task defaults.",
  tick:"Display the time remaining until the active focus session ends.",
  runProcess:"Spawn a bounded subprocess, supply standard input and return collected output or a failure.",
  runCode:"Compile once and run custom input or compare the program against independent Binary Search fixtures.",
  handle:"Register a main-process handler that accepts calls from the application window’s main frame.",
  allowed:"Restrict external browser navigation to HTTP or HTTPS URLs.",
  loadPage:"Create or reuse an isolated web view and navigate it to the requested URL.",
  specs:"Estimate the local model tier using RAM, available model storage and detected NVIDIA memory.",
  listModels:"Query local Ollama tags and return installed model names, or report service unavailability.",
  description:"Fetch the recognized problem’s statement and convert the returned HTML into plain text.",
  makeIndex:"Build navigable local search records from lessons, chapters and learner-authored material.",
  findPassages:"Score terms in titles and body text, then return up to eight matching records.",
  mountTutor:"Create the contextual tutor panel and bind conversations, source selection and streamed replies.",
  recordRecall:"Calculate the next due date from a self-rating and the previous practice interval.",
  mergeWorkspace:"Merge incoming records by stable keys while retaining current values on conflicts.",
  previewRepair:"Propose dates for overdue tasks within the next seven days and the supplied daily capacity.",
  initializeTools:"Supply missing studio arrays and dictionaries so earlier workspaces can use newer features.",
  showSolution:"Load references, verification labels and saved drafts for the selected exercise.",
  languageBlock:"Render one language implementation with its applicable release-test evidence.",
  nextProblem:"Find the first unsolved NeetCode item and produce its question route.",
  setupGuide:"Mount the guide and restore the learner’s original navigation when it closes.",
  upgrade:"Migrate eligible legacy tasks and initialize missing workspace collections.",
  seed:"Create the initial year of daily DSA and subject tasks with stable per-task identifiers.",
  monthOf:"Compute the zero-based curriculum month relative to the December 2026 start.",
  filterProblems:"Apply title, solved-state and difficulty conditions and hide empty category groups.",
  accuracyView:"Present recorded test results, sample inputs and expected versus actual outputs.",
  themeSettings:"Build the Settings controls and preview for the subject appearance system.",
  paint:"Apply subject colors, illustrations, scene visibility and motion preferences."
};
const esc=s=>String(s).replaceAll("|","&#124;").replace(/\s+/g," ").trim();
const short=(s,n=120)=>s.length>n?s.slice(0,n-1)+"…":s;
const inline=s=>"<code>"+String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll("|","&#124;")+"</code>";
const write=(file,body)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,body.trimEnd()+"\n");};
function tree(dir){return fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e=>e.isDirectory()?tree(dir+"/"+e.name):[dir+"/"+e.name]);}
function children(n){return Object.values(n).flatMap(x=>Array.isArray(x)?x:[x]).filter(x=>x&&typeof x==="object"&&x.type);}
const isFn=n=>["FunctionDeclaration","FunctionExpression","ArrowFunctionExpression"].includes(n?.type);
function jsDefs(src){
 const items=[];
 const text=n=>n?src.slice(n.start,n.end):"";
 function visit(n,parent,outer){
  if(isFn(n)){
   const event=parent?.type==="CallExpression"?text(parent.callee):"";
   const arg=event&&parent.arguments[0]?.type==="Literal"?String(parent.arguments[0].value):"";
   const inferred=parent?.type==="VariableDeclarator"?text(parent.id):parent?.type==="AssignmentExpression"?text(parent.left):parent?.type==="Property"?text(parent.key):event?event+(arg?"("+arg+")":"")+" callback":n.type==="ArrowFunctionExpression"?"inline callback":"function expression";
   const name=n.id?.name||inferred, calls=new Set(), writes=new Set(), returns=[],errors=[];
   function effects(x){
    if(x!==n&&isFn(x))return;
    if(x.type==="CallExpression")calls.add(short(text(x.callee).split("\n")[0],75));
    if(x.type==="AssignmentExpression")writes.add(short(text(x.left),80));
    if(x.type==="ReturnStatement"&&x.argument)returns.push(short(esc(text(x.argument))));
    if(x.type==="ThrowStatement")errors.push(short(esc(text(x.argument))));
    children(x).forEach(effects);
   }
   effects(n);if(n.type==="ArrowFunctionExpression"&&n.expression)returns.push(short(esc(text(n.body))));
   const line=src.slice(0,n.start).split("\n").length;
   let summary=purpose[name];
   if(!summary&&event==="handle")summary=ipcPurpose[arg]||"Main-process implementation of the "+arg+" IPC request.";
   if(!summary&&event)summary="Callback supplied to "+short(event,70)+(arg?" for "+arg:"")+(outer?" inside "+short(outer,70):"")+".";
   if(!summary&&parent?.type==="AssignmentExpression")summary="Implements "+short(inferred,90)+(outer?" in "+short(outer,80):"")+".";
   if(!summary&&returns.length)summary="Produces "+inline(returns[0])+(outer?" inside "+esc(short(outer,75)):"")+".";
   if(!summary)summary="Coordinates "+(calls.size?[...calls].slice(0,4).map(inline).join(", "):inline(name))+(outer?" inside "+esc(short(outer,75)):"")+".";
   items.push({name,outer,line,params:n.params.map(text),code:text(n),summary,calls:[...calls],writes:[...writes],returns,errors});
   outer=name;
  }
  children(n).forEach(c=>visit(c,n,outer));
 }
 visit(parseAst(src),null,"");return items;
}
const pyParser=String.raw`import ast,json,sys
s=open(sys.argv[1],encoding="utf8").read(); t=ast.parse(s)
def item(n):
 code=lambda x:ast.get_source_segment(s,x) or ""
 return dict(name=getattr(n,"name","lambda"),outer="",line=n.lineno,params=[ast.unparse(n.args)],code=code(n),summary=ast.get_docstring(n) if isinstance(n,ast.FunctionDef) else "",calls=[ast.unparse(i.func) for i in ast.walk(n) if isinstance(i,ast.Call)],writes=[],returns=[ast.unparse(i.value)[:100] for i in ast.walk(n) if isinstance(i,ast.Return) and i.value],errors=[])
print(json.dumps([item(n) for n in ast.walk(t) if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef,ast.Lambda))]))
`;
const files=["src/main","src/renderer","scripts","tests"].flatMap(tree).filter(f=>/\.(?:js|cjs|mjs|py)$/.test(f));
let total=0;
const index=["# Function and module reference","","Each function, nested helper and inline callback has its own page with parameters, exact source, and observable operations. Callbacks are identified by their binding or caller and source line. Database contents and bundled Java/C++ examples are indexed as assets. Screenshots show the enclosing feature; background operations have no separate visual output.","","[Full file and data inventory](inventory.md) · [Feature guide](../features/README.md)","","| Module | Functions | Responsibility |","| --- | ---: | --- |"];
for(const file of files){
 const src=fs.readFileSync(file,"utf8"), stem=path.basename(file,path.extname(file)), id=file.replace(/\.[^.]+$/,"").replaceAll("/","-");
 const [desc,img]=modules[stem]||["Project support module.",null];
 const defs=file.endsWith(".py")?JSON.parse(execFileSync("python",["-X","utf8","-c",pyParser,file],{encoding:"utf8"})):jsDefs(src);
 const folder=root+"/"+id;
 const moduleDoc=["# "+path.basename(file),"",desc,"","[Complete source](../../../"+file+") · [All modules](../README.md)",""];
 if(img)moduleDoc.push("![Representative "+img+" screen](../../images/"+img+".png)","");
 if(!defs.length)moduleDoc.push("This file primarily declares content or runs top-level statements. See the complete source for its data or build steps.");
 for(const [i,f] of defs.entries()){
  const slug=String(i+1).padStart(3,"0")+"-"+f.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,54).replace(/-$/,"")+".md";
  moduleDoc.push("- ["+esc(short(f.name,100)).replaceAll("[","\\[").replaceAll("]","\\]")+" · line "+f.line+"]("+slug+")");
  const body=["# "+esc(f.name),"","[Module](README.md) · [Source at line "+f.line+"](../../../"+file+"#L"+f.line+")","",f.summary||purpose[f.name]||"Build helper in "+inline(path.basename(file))+".","","**Inputs** "+(f.params.filter(Boolean).map(inline).join(", ")||"No explicit parameters.")];
  if(f.outer)body.push("","**Enclosing function** "+inline(f.outer));
  for(const [key,label] of [["calls","Calls"],["writes","Assignments"],["returns","Return expressions"],["errors","Explicit errors"]]){
   const values=[...new Set(f[key])];if(values.length)body.push("","**"+label+"** "+values.slice(0,12).map(inline).join(", ")+(values.length>12?" (additional operations appear in the source below).":""));
  }
  if(img)body.push("","[See this feature in the running application](../../images/"+img+".png)");
  const fence="~".repeat(Math.max(3,...[...f.code.matchAll(/~+/g)].map(m=>m[0].length+1)));
  body.push("","## Implementation","",fence+(file.endsWith(".py")?"python":"javascript"),f.code,fence);
  write(folder+"/"+slug,body.join("\n"));total++;
 }
 write(folder+"/README.md",moduleDoc.join("\n"));index.push("| ["+file+"]("+id+"/README.md) | "+defs.length+" | "+desc+" |");
}
write(root+"/README.md",index.join("\n")+"\n\n"+files.length+" modules and "+total+" function definitions indexed.");
const inventory=["# Source and offline data inventory","","[Function reference](README.md) · [Storage model](../database.md)","","## First-party source and configuration",""];
for(const f of ["README.md","package.json","package-lock.json","index.html",".gitignore",...tree("src"),...tree("tests"),...tree("scripts").filter(f=>!f.includes("__pycache__")),...tree("assets")]){
 let info="";
 if(f.endsWith(".json")&&f.startsWith("src/")){const j=JSON.parse(fs.readFileSync(f,"utf8"));info=" — "+Object.keys(j).length+" top-level "+(Array.isArray(j)?"entries":"keys");}
 inventory.push("- ["+f+"](../../"+f+")"+info);
}
inventory.push("","## Bundled editorial and media files","","Each link opens the complete stored asset, including source attribution and code where present. Editorial implementations are study content; the app functions used to load them appear in the function reference.","","| Asset | Contents |","| --- | --- |");
for(const f of tree("public")){
 let kind="Static resource or license";
 if(f.endsWith(".json")){const j=JSON.parse(fs.readFileSync(f,"utf8"));kind=j.methods?j.methods.length+" methods — "+j.methods.map(m=>esc(m.name)).join(", "):Object.keys(j).length+" keyed entries";}
 inventory.push("| ["+f+"](../../"+f+") | "+kind+" |");
}
write(root+"/inventory.md",inventory.join("\n"));
console.log(files.length+" modules, "+total+" function pages.");
