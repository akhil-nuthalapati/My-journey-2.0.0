# p.waitForFunction callback

[Module](README.md) · [Source at line 22](../../../tests/test-study-tools.cjs#L22)

Callback supplied to p.waitForFunction inside async()=>{
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),"jour….

**Inputs** No explicit parameters.

**Enclosing function** <code>async()=&gt;{
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),"journey-studio-"));
 const app=await _electron.launch({executablePath:require("electron"),args:[".","--user-data-dir="+profile]});
 try{
 const p=await app.firstWindow();p.setDefaultTimeout(12000);const errors=[];p.on("pageerror",e=&gt;errors.push(e.message));
 const btn=n=&gt;p.getByRole("button",{name:n,exact:true});
 await p.locator("nav").getByRole("button",{name:"Practice",exact:true}).click();
 await btn("Playground").click();await p.locator("[data-source]").fill("SELECT c.name, count(i.id) FROM candidates c LEFT JOIN interviews i ON c.id=i.candidate_id GROUP BY c.id ORDER BY c.id;");
 await p.locator("[data-check]").click();await p.getByText("Result matches the exercise fixture.").waitFor();assert.equal(await p.locator(".grid-scroll tbody tr").count(),4);
 await p.locator("[data-source]").fill("SELECT nonexistent FROM candidates;");
 await p.locator("[data-run]").click();await p.getByText(/no such column/).waitFor();
 await p.locator("[data-lang]").selectOption("cpp");await p.locator("[data-source]").fill("#include &lt;iostream&gt;\nint main(){int n,t;std::cin&gt;&gt;n&gt;&gt;t;int result=-1;for(int i=0;i&lt;n;i++){int x;std::cin&gt;&gt;x;if(x==t)result=i;}std::cout&lt;&lt;result;}");
 await p.locator("[data-check]").click();await p.getByText("21/21 cases passed.").waitFor();
 await p.locator("[data-lang]").selectOption("java");await p.locator("[data-source]").fill("class Main {public static void main(String[] args){System.out.println(-1);}}");await p.locator("[data-check]").click();await p.getByText(/Smallest failing fixture/).waitFor();
 await btn("Study tools").click();await btn("Search").click();await p.locator(".studio-body input").fill("JDBC");await p.locator("[data-hits] button").first().click();await p.getByLabel("My mastery").selectOption("Explained from memory");
 await btn("Practice next unsolved").click();await btn("Review").click();await btn("Independent").click();await p.getByLabel("Mistake category").fill("Boundary");await p.getByLabel("Correction and example").fill("Check the final remaining element.");await btn("Save mistake").click();
 await btn("Study tools").click();await btn("Mistakes").click();await p.getByText("Check the final remaining element.").waitFor();await btn("Revision").click();await p.getByText(/Used a hint ·/).waitFor();
 await btn("Portfolio").click();await p.getByLabel("Project or milestone").fill("JDBC demo");await p.getByLabel("Evidence, repository links and decisions").fill("Transaction rolls back a failed batch.");await btn("Add evidence").click();await p.getByRole("heading",{name:"JDBC demo"}).waitFor();
 await btn("Mock interview").click();await btn("Begin interview").click();await p.getByLabel("Your answer").fill("Static selection uses declared types.");await btn("Submit and follow up").click();await p.getByLabel("Your answer").fill("Overload changes with declaration.");await btn("Finish interview").click();await p.locator(".studio-body details summary").click();await p.getByText(/Reference rubric/).waitFor();
 await btn("Ask My Journey").click();await p.locator("[data-prompt]").fill("Reply with the word READY.");await p.locator("[data-send]").click();await p.waitForFunction(()=&gt;!document.querySelector("[data-stop]").disabled &amp;&amp; document.querySelector("[data-log] p:last-child")?.textContent.length&gt;0 &#124;&#124; document.querySelector(".tutor-pane [role=status]")?.textContent.includes("qwen"),null,{timeout:110000});
 await p.waitForFunction(()=&gt;document.querySelector("[data-stop]").disabled,null,{timeout:100000});assert.match(await p.locator(".tutor-pane [role=status]").textContent(),/qwen/);await p.locator("[data-note]").click();await p.getByText("Saved to Notes.").waitFor();await p.locator("[data-close]").click();
 await btn("Settings").click();await p.evaluate(async()=&gt;{const data=await window.journey.load();if(!data.studio.chats.length)throw Error("Missing saved chat");});
 const before=await p.evaluate(()=&gt;window.journey.load());
 const backup=structuredClone(before);
 backup.notes="Restored evidence from a second workspace.";
 backup.tasks.push({id:"repair-test",title:"Overdue fixture",track:"SQL",date:"2025-01-03",min:15,done:false});
 const filename=path.join(profile,"fixture.json");fs.writeFileSync(filename,JSON.stringify(backup));
 await app.evaluate(({dialog},file)=&gt;{dialog.showOpenDialog=async()=&gt;({filePaths:[file]});},filename);
 await p.locator("#restore-backup").click();await btn("Merge backup").click();
 await p.locator("nav").getByRole("button",{name:"Today",exact:true}).waitFor();
 await p.waitForFunction(async()=&gt; (await window.journey.load()).tasks.some(t=&gt;t.id==="repair-test"));
 await p.locator("nav").getByRole("button",{name:"Plan",exact:true}).click();await btn("Repair week").click();
 await p.getByLabel("Daily study budget in minutes").fill("1440");await btn("Preview moves").click();await btn("Apply these moves").click();
 assert.notEqual((await p.evaluate(()=&gt;window.journey.load())).tasks.find(t=&gt;t.id==="repair-test").date,"2025-01-03");
 await btn("Undo last repair").click();assert.equal((await p.evaluate(()=&gt;window.journey.load())).tasks.find(t=&gt;t.id==="repair-test").date,"2025-01-03");
 await btn("Settings").click();fs.writeFileSync(filename,JSON.stringify({...backup,studio:{chats:"broken"}}));await p.locator("#restore-backup").click();await p.getByText(/Invalid workspace records/).waitFor();
 fs.writeFileSync(filename,JSON.stringify(backup));await p.locator("#restore-backup").click();await btn("Replace workspace").click();
 await p.waitForFunction(async()=&gt; (await window.journey.load()).notes==="Restored evidence from a second workspace.");
 assert.ok(fs.readdirSync(profile).some(n=&gt;n.startsWith("before-restore-")));
 console.log("Backup merge, replacement, recovery copy, invalid-file rejection, plan repair and undo passed.");
 assert.deepEqual(errors,[]);console.log("Passed SQL fixtures and errors, native Java and C++ execution, comparison fixtures, mastery, review, notebook, portfolio, mock interview, and live Ollama tutor.");
 }finally{await app.close()}
} callback</code>

**Calls** <code>document.querySelector</code>, <code>document.querySelector(".tutor-pane [role=status]")?.textContent.includes</code>

**Return expressions** <code>!document.querySelector("[data-stop]").disabled &amp;&amp; document.querySelector("[data-log] p:last-child")?.textContent.lengt…</code>

## Implementation

~~~javascript
()=>!document.querySelector("[data-stop]").disabled && document.querySelector("[data-log] p:last-child")?.textContent.length>0 || document.querySelector(".tutor-pane [role=status]")?.textContent.includes("qwen")
~~~
