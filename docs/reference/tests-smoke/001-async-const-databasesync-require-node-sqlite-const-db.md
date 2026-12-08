# async () => { const {DatabaseSync}=require("node:sqlite"); const db=new DatabaseSync(path.join(profile,"journey.sqlite")); const fixture={version:1,notes:"Existing notes",bookmarks:[],tasks:[ {id:"original",title:"Arrays",track:"DSA",min:20,date:"2026-12-06",done:false}, {id:"sql",title:"SQL diagnostic",track:"SQL",min:30,date:"2026-12-06",done:false}, {id:"complete",title:"Arrays",track:"DSA",min:35,date:"2026-12-07",done:true}, {id:"edited",title:"My chosen exercise",track:"DSA",min:25,date:"2026-12-08",done:false}]}; db.exec("CREATE TABLE workspace(id INTEGER PRIMARY KEY,data TEXT NOT NULL)"); db.prepare("INSERT INTO workspace VALUES(1,?)").run(JSON.stringify(fixture));db.close(); const launch = () => _electron.launch({ executablePath: process.env.JOURNEY_TEST_SOURCE ? require("electron") : path.resolve("release/win-unpacked/My Journey.exe"), args: [...(process.env.JOURNEY_TEST_SOURCE ? ["."] : []),"--user-data-dir=" + profile], }); let app = await launch(); try { let page = await app.firstWindow(); page.setDefaultTimeout(10000); page.on("pageerror", console.error); await page.locator("nav button").first().waitFor(); await page.locator("nav").getByRole("button",{name:"Practice",exact:true}).click(); const assert = require("node:assert/strict"); assert.equal(await page.locator(".nc-row").count(),150); await page.locator("#nc-category").selectOption({label:"Binary Search"}); await page.locator("#nc-query").fill("binary search"); assert.equal(await page.locator(".nc-row:visible").count(),1); await page.locator(".nc-row:visible input").check(); await page.getByText(/1 \/ 150 solved/).waitFor(); await page.locator(".nc-row:visible button").click(); await page.getByText("Find a target index in sorted input or return minus one.").waitFor(); await page.getByLabel("Needs revision").check(); await page.getByRole("button",{name:"Start my attempt"}).click(); await page.locator("#scratch").fill("Check the last remaining candidate."); await page.getByRole("button",{name:"Solutions",exact:true}).click(); await page.getByRole("heading",{name:"NeetCode approach comparison"}).waitFor(); assert.equal(await page.locator("#solution-host small").filter({hasText:/163\/163 checks passed/}).count(),6); await page.locator("#solution-language").selectOption("cpp"); await page.locator("nav").getByRole("button",{name:"Progress"}).click(); await page.getByRole("heading",{name:"Needs revision"}).waitFor(); await page.getByRole("button",{name:"Accuracy lab",exact:true}).click(); await page.locator("article details").first().waitFor(); await page.getByRole("button",{name:"Today",exact:true}).click(); const migrated=await page.evaluate(()=>window.journey.load()); require("node:assert/strict").deepEqual(migrated.tasks.slice(1),fixture.tasks.slice(1)); if(migrated.version!==2&#124;&#124;migrated.tasks[0].pattern!==0&#124;&#124;migrated.notes!==fixture.notes)throw Error("Migration failed"); if(!require("node:fs").existsSync(path.join(profile,"workspace-before-1.1.json")))throw Error("Missing pre-update backup"); await page.getByRole("button", { name: "+ Add task" }).click(); await page.locator("dialog[open] [name=title]").fill("Persistence check"); await page.getByText("Save task", { exact: true }).click(); await page.locator(".task").getByText("Persistence check", { exact: true }).waitFor(); await page .getByRole("button", { name: "Learn", exact: true }) .click(); await page.locator(".lesson-stop button").first().click(); await page.getByRole("heading",{name:"Completion questions"}).waitFor(); await page.locator("#subject-picker").selectOption({label:"Arrays"}); await page.getByRole("button",{name:"Dutch national flag · three-way partition",exact:true}).click(); if(await page.locator(".problem").count()<3)throw Error("Unexpected partition group"); await page.getByText("Sort Colors",{exact:true}).waitFor(); await page.locator(".problem").filter({hasText:"Sort Colors"}).getByRole("button",{name:"Practice",exact:true}).click(); await page.getByRole("button",{name:"Solutions",exact:true}).click(); await page.getByRole("heading",{name:"Reference solutions"}).waitFor(); if(!await page.locator("#solution-host code").count())throw Error("Missing reference code"); await page.getByRole("button",{name:"Display full question"}).click(); await page.waitForFunction(()=>document.querySelector("#statement")?.textContent.includes("colors")); await page.locator("#back").click(); await page.locator("#back").click(); await page.locator(".problem input").first().check(); await page.locator(".solve-progress").getByText(/^1 \/ /).waitFor(); await page.locator(".difficulty").first().waitFor(); await page.getByRole("button",{name:"← Concept track"}).click(); await page.getByRole("button", { name: "Attach course problem" }).click(); await page.locator("#course [name=name]").fill("Course exercise"); await page.locator("#course [name=url]").fill("https://example.org/course"); await page.getByRole("button", { name: "Save link" }).click(); await page.getByText("Course exercise", { exact: true }).waitFor(); await page.locator("nav").getByRole("button",{name:"Practice"}).click(); await page.getByRole("button",{name:"Platforms",exact:true}).click(); await page.getByRole("button",{name:"HackerRank",exact:true}).waitFor(); const live=await page.evaluate(async()=>{ const results=[]; for(const [p,q] of [["GitHub","spring boot"],["LeetCode","two-sum"]]){ try{results.push([p,(await window.journey.lookup(p,q)).length])}catch(e){results.push([p,e.message])} } return results; });console.log("Live lookups:",live); await page.getByRole("button",{name:"Interview drills",exact:true}).click(); await page.locator("#attempt").fill("Declared type selects the overload."); await page.getByRole("button",{name:"Reveal worked answer"}).click(); await page.getByRole("heading",{name:"Answer and rubric"}).waitFor(); await page.locator("#mistake").fill("Review dynamic dispatch"); await page.locator("#outcome").selectOption("Needs retry"); await page.getByRole("button", { name: "Settings", exact: true }).click(); await page.locator("#focus").selectOption("35"); await page.locator("#themeMode").selectOption("fixed"); await page.locator("#defaultTheme").selectOption("DBMS"); await page.locator("#ambientLoop").uncheck(); await page.locator("#reactive").focus(); await page.waitForFunction(()=>document.querySelector(".ambient").style.getPropertyValue("--dx")!==""); await page.locator("#reactive").uncheck(); await page.mouse.move(400,230); await page.waitForFunction(()=>document.querySelector(".ambient").dataset.react==="off" && document.querySelector(".ambient").dataset.loop==="off"); await page.locator("#scenes").uncheck(); if(await page.locator(".ambient").isVisible())throw Error("Scene toggle failed"); await page.getByRole("button",{name:"Learn",exact:true}).click(); if(await page.locator("body").getAttribute("data-world")!=="DBMS")throw Error("Pinned mode failed"); await page.getByRole("button",{name:"Plan",exact:true}).click(); await page.getByRole("button", { name: "Roadmap", exact: true }).click(); await page.getByRole("button",{name:"M1",exact:true}).waitFor(); await page.getByRole("button", { name: "M5", exact: true }).click(); await page.getByRole("heading", { name: "Interview readiness" }).waitFor(); const server = require("node:http").createServer((req, res) => res.end("Study reference"), ); await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve)); try { await page .getByRole("button", { name: "Web Research", exact: true }) .click(); await page .locator("#url") .fill("http://127.0.0.1:" + server.address().port); await page.getByRole("button", { name: "Go", exact: true }).click(); await page.waitForFunction(() => document.querySelector("#url").value.endsWith("/"), ); if(await page.locator("aside").isVisible()&#124;&#124;await page.locator("#subject-picker").isVisible())throw Error("Viewer chrome still visible"); if(!await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].isFullScreen()))throw Error("Expected native full screen"); await page.getByRole("button", { name: "Bookmark", exact: true }).click(); await page.getByRole("button", { name: "Library", exact: true }).click(); await page .getByRole("button", { name: "127.0.0.1", exact: true }) .waitFor(); } finally { await page.getByRole("button",{name:"← My Journey"}).click(); await page.locator("nav").getByRole("button",{name:"Practice"}).click(); await page.getByRole("button",{name:"Platforms",exact:true}).click(); // Exercise the result-viewer route against an offline fixture. await page.locator("#lookup-results").evaluate((el,url)=>{ const b=document.createElement("button");b.dataset.act="platform-result";b.dataset.arg=url;b.textContent="Local reference";el.append(b) },"http://127.0.0.1:"+server.address().port); await page.getByRole("button",{name:"Local reference"}).click(); await page.waitForFunction(()=>document.querySelector("#platform-frame")?.textContent===""); if(await page.locator("aside").isVisible())throw Error("Platform still shows planner"); server.close(); } await page.getByRole("button",{name:"← My Journey"}).click(); await page.getByRole("button", { name: "Progress", exact: true }).click(); await page.locator("progress").first().waitFor(); await app.close(); app = await launch(); page = await app.firstWindow(); await page .locator(".task").getByText("Persistence check", { exact: true }) .waitFor({ timeout: 10000 }); if(await page.locator("body").getAttribute("data-world")!=="DBMS")throw Error("Theme persistence failed"); console.log( "Passed task creation, monthly roadmap, checkpoint selection, progress and restart persistence.", ); } finally { await app.close(); } } callback

[Module](README.md) · [Source at line 8](../../../tests/smoke.cjs#L8)

Callback supplied to async () => {
  const {DatabaseSync}=require("node:sqlite");
  cons….

**Inputs** No explicit parameters.

**Calls** <code>require</code>, <code>path.join</code>, <code>db.exec</code>, <code>db.prepare("INSERT INTO workspace VALUES(1,?)").run</code>, <code>db.prepare</code>, <code>JSON.stringify</code>, <code>db.close</code>, <code>launch</code>, <code>app.firstWindow</code>, <code>page.setDefaultTimeout</code>, <code>page.on</code>, <code>page.locator("nav button").first().waitFor</code> (additional operations appear in the source below).

**Assignments** <code>app</code>, <code>page</code>

**Explicit errors** <code>Error("Migration failed")</code>, <code>Error("Missing pre-update backup")</code>, <code>Error("Unexpected partition group")</code>, <code>Error("Missing reference code")</code>, <code>Error("Scene toggle failed")</code>, <code>Error("Pinned mode failed")</code>, <code>Error("Viewer chrome still visible")</code>, <code>Error("Expected native full screen")</code>, <code>Error("Platform still shows planner")</code>, <code>Error("Theme persistence failed")</code>

## Implementation

~~~javascript
async () => {
  const {DatabaseSync}=require("node:sqlite");
  const db=new DatabaseSync(path.join(profile,"journey.sqlite"));
  const fixture={version:1,notes:"Existing notes",bookmarks:[],tasks:[
    {id:"original",title:"Arrays",track:"DSA",min:20,date:"2026-12-06",done:false},
    {id:"sql",title:"SQL diagnostic",track:"SQL",min:30,date:"2026-12-06",done:false},
    {id:"complete",title:"Arrays",track:"DSA",min:35,date:"2026-12-07",done:true},
    {id:"edited",title:"My chosen exercise",track:"DSA",min:25,date:"2026-12-08",done:false}]};
  db.exec("CREATE TABLE workspace(id INTEGER PRIMARY KEY,data TEXT NOT NULL)");
  db.prepare("INSERT INTO workspace VALUES(1,?)").run(JSON.stringify(fixture));db.close();
  const launch = () =>
    _electron.launch({
      executablePath: process.env.JOURNEY_TEST_SOURCE ? require("electron") : path.resolve("release/win-unpacked/My Journey.exe"),
      args: [...(process.env.JOURNEY_TEST_SOURCE ? ["."] : []),"--user-data-dir=" + profile],
    });
  let app = await launch();
  try {
    let page = await app.firstWindow();
    page.setDefaultTimeout(10000);
    page.on("pageerror", console.error);
    await page.locator("nav button").first().waitFor();
    await page.locator("nav").getByRole("button",{name:"Practice",exact:true}).click();
    const assert = require("node:assert/strict");
    assert.equal(await page.locator(".nc-row").count(),150);
    await page.locator("#nc-category").selectOption({label:"Binary Search"});
    await page.locator("#nc-query").fill("binary search");
    assert.equal(await page.locator(".nc-row:visible").count(),1);
    await page.locator(".nc-row:visible input").check();
    await page.getByText(/1 \/ 150 solved/).waitFor();
    await page.locator(".nc-row:visible button").click();
    await page.getByText("Find a target index in sorted input or return minus one.").waitFor();
    await page.getByLabel("Needs revision").check();
    await page.getByRole("button",{name:"Start my attempt"}).click();
    await page.locator("#scratch").fill("Check the last remaining candidate.");
    await page.getByRole("button",{name:"Solutions",exact:true}).click();
    await page.getByRole("heading",{name:"NeetCode approach comparison"}).waitFor();
    assert.equal(await page.locator("#solution-host small").filter({hasText:/163\/163 checks passed/}).count(),6);
    await page.locator("#solution-language").selectOption("cpp");
    await page.locator("nav").getByRole("button",{name:"Progress"}).click();
    await page.getByRole("heading",{name:"Needs revision"}).waitFor();
    await page.getByRole("button",{name:"Accuracy lab",exact:true}).click();
    await page.locator("article details").first().waitFor();
    await page.getByRole("button",{name:"Today",exact:true}).click();
    const migrated=await page.evaluate(()=>window.journey.load());
    require("node:assert/strict").deepEqual(migrated.tasks.slice(1),fixture.tasks.slice(1));
    if(migrated.version!==2||migrated.tasks[0].pattern!==0||migrated.notes!==fixture.notes)throw Error("Migration failed");
    if(!require("node:fs").existsSync(path.join(profile,"workspace-before-1.1.json")))throw Error("Missing pre-update backup");
    await page.getByRole("button", { name: "+ Add task" }).click();
    await page.locator("dialog[open] [name=title]").fill("Persistence check");
    await page.getByText("Save task", { exact: true }).click();
    await page.locator(".task").getByText("Persistence check", { exact: true }).waitFor();
    await page
      .getByRole("button", { name: "Learn", exact: true })
      .click();
    await page.locator(".lesson-stop button").first().click();
    await page.getByRole("heading",{name:"Completion questions"}).waitFor();
    await page.locator("#subject-picker").selectOption({label:"Arrays"});
    await page.getByRole("button",{name:"Dutch national flag · three-way partition",exact:true}).click();
    if(await page.locator(".problem").count()<3)throw Error("Unexpected partition group");
    await page.getByText("Sort Colors",{exact:true}).waitFor();
    await page.locator(".problem").filter({hasText:"Sort Colors"}).getByRole("button",{name:"Practice",exact:true}).click();
    await page.getByRole("button",{name:"Solutions",exact:true}).click();
    await page.getByRole("heading",{name:"Reference solutions"}).waitFor();
    if(!await page.locator("#solution-host code").count())throw Error("Missing reference code");
    await page.getByRole("button",{name:"Display full question"}).click();
    await page.waitForFunction(()=>document.querySelector("#statement")?.textContent.includes("colors"));
    await page.locator("#back").click();
    await page.locator("#back").click();
    await page.locator(".problem input").first().check();
    await page.locator(".solve-progress").getByText(/^1 \/ /).waitFor();
    await page.locator(".difficulty").first().waitFor();
    await page.getByRole("button",{name:"← Concept track"}).click();
    await page.getByRole("button", { name: "Attach course problem" }).click();
    await page.locator("#course [name=name]").fill("Course exercise");
    await page.locator("#course [name=url]").fill("https://example.org/course");
    await page.getByRole("button", { name: "Save link" }).click();
    await page.getByText("Course exercise", { exact: true }).waitFor();
    await page.locator("nav").getByRole("button",{name:"Practice"}).click();
    await page.getByRole("button",{name:"Platforms",exact:true}).click();
    await page.getByRole("button",{name:"HackerRank",exact:true}).waitFor();
    const live=await page.evaluate(async()=>{
       const results=[];
       for(const [p,q] of [["GitHub","spring boot"],["LeetCode","two-sum"]]){
          try{results.push([p,(await window.journey.lookup(p,q)).length])}catch(e){results.push([p,e.message])}
       }
       return results;
    });console.log("Live lookups:",live);
    await page.getByRole("button",{name:"Interview drills",exact:true}).click();
    await page.locator("#attempt").fill("Declared type selects the overload.");
    await page.getByRole("button",{name:"Reveal worked answer"}).click();
    await page.getByRole("heading",{name:"Answer and rubric"}).waitFor();
    await page.locator("#mistake").fill("Review dynamic dispatch");
    await page.locator("#outcome").selectOption("Needs retry");
    await page.getByRole("button", { name: "Settings", exact: true }).click();
    await page.locator("#focus").selectOption("35");
    await page.locator("#themeMode").selectOption("fixed");
    await page.locator("#defaultTheme").selectOption("DBMS");
    await page.locator("#ambientLoop").uncheck();
    await page.locator("#reactive").focus();
    await page.waitForFunction(()=>document.querySelector(".ambient").style.getPropertyValue("--dx")!=="");
    await page.locator("#reactive").uncheck();
    await page.mouse.move(400,230);
    await page.waitForFunction(()=>document.querySelector(".ambient").dataset.react==="off" && document.querySelector(".ambient").dataset.loop==="off");
    await page.locator("#scenes").uncheck();
    if(await page.locator(".ambient").isVisible())throw Error("Scene toggle failed");
    await page.getByRole("button",{name:"Learn",exact:true}).click();
    if(await page.locator("body").getAttribute("data-world")!=="DBMS")throw Error("Pinned mode failed");
    await page.getByRole("button",{name:"Plan",exact:true}).click();
    await page.getByRole("button", { name: "Roadmap", exact: true }).click();
    await page.getByRole("button",{name:"M1",exact:true}).waitFor();
    await page.getByRole("button", { name: "M5", exact: true }).click();
    await page.getByRole("heading", { name: "Interview readiness" }).waitFor();

    const server = require("node:http").createServer((req, res) =>
      res.end("Study reference"),
    );
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    try {
      await page
        .getByRole("button", { name: "Web Research", exact: true })
        .click();
      await page
        .locator("#url")
        .fill("http://127.0.0.1:" + server.address().port);
      await page.getByRole("button", { name: "Go", exact: true }).click();
      await page.waitForFunction(() =>
        document.querySelector("#url").value.endsWith("/"),
      );
      if(await page.locator("aside").isVisible()||await page.locator("#subject-picker").isVisible())throw Error("Viewer chrome still visible");
      if(!await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].isFullScreen()))throw Error("Expected native full screen");
      await page.getByRole("button", { name: "Bookmark", exact: true }).click();
      await page.getByRole("button", { name: "Library", exact: true }).click();
      await page
        .getByRole("button", { name: "127.0.0.1", exact: true })
        .waitFor();
    } finally {
      await page.getByRole("button",{name:"← My Journey"}).click();
      await page.locator("nav").getByRole("button",{name:"Practice"}).click();
    await page.getByRole("button",{name:"Platforms",exact:true}).click();
      // Exercise the result-viewer route against an offline fixture.
      await page.locator("#lookup-results").evaluate((el,url)=>{
        const b=document.createElement("button");b.dataset.act="platform-result";b.dataset.arg=url;b.textContent="Local reference";el.append(b)
      },"http://127.0.0.1:"+server.address().port);
      await page.getByRole("button",{name:"Local reference"}).click();
      await page.waitForFunction(()=>document.querySelector("#platform-frame")?.textContent==="");
      if(await page.locator("aside").isVisible())throw Error("Platform still shows planner");
      server.close();
    }
    await page.getByRole("button",{name:"← My Journey"}).click();
    await page.getByRole("button", { name: "Progress", exact: true }).click();
    await page.locator("progress").first().waitFor();
    await app.close();
    app = await launch();
    page = await app.firstWindow();
    await page
      .locator(".task").getByText("Persistence check", { exact: true })
      .waitFor({ timeout: 10000 });
    if(await page.locator("body").getAttribute("data-world")!=="DBMS")throw Error("Theme persistence failed");
    console.log(
      "Passed task creation, monthly roadmap, checkpoint selection, progress and restart persistence.",
    );
  } finally {
    await app.close();
  }
}
~~~
