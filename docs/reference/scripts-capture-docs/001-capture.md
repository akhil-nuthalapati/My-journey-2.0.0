# capture

[Module](README.md) · [Source at line 3](../../../scripts/capture-docs.cjs#L3)

Coordinates <code>fs.mkdtempSync</code>, <code>path.join</code>, <code>os.tmpdir</code>, <code>_electron.launch</code>.

**Inputs** No explicit parameters.

**Calls** <code>fs.mkdtempSync</code>, <code>path.join</code>, <code>os.tmpdir</code>, <code>_electron.launch</code>, <code>require</code>, <code>app.firstWindow</code>, <code>p.setDefaultTimeout</code>, <code>p.emulateMedia</code>, <code>p.locator(".today-hero").waitFor</code>, <code>p.locator</code>, <code>shot</code>, <code>p.locator("#open-guide").click</code> (additional operations appear in the source below).

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async function capture() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(),"journey-docs-"));
  const app = await _electron.launch({executablePath:require("electron"),args:[".","--user-data-dir="+profile]});
  try {
    const p=await app.firstWindow();
    p.setDefaultTimeout(12000);
    await p.emulateMedia({reducedMotion:"reduce"});
    const button=name=>p.getByRole("button",{name,exact:true});
    const main=name=>p.locator("nav").getByRole("button",{name,exact:true}).click();
    const shot=async(name,area)=>{await (area||p).screenshot({path:path.join("docs/images",name+".png"),animations:"disabled"});};
    await p.locator(".today-hero").waitFor(); await shot("today");
    await p.locator("#open-guide").click();await shot("guide");await button("Skip tour").click();
    await main("Plan");await shot("week");await button("Roadmap").click();await button("M5").click();await shot("roadmap");
    await p.locator("#subject-picker").selectOption({label:"JDBC"});await p.locator(".lesson-stop button").first().click();
    await p.getByLabel("My mastery").selectOption("Explained from memory");await p.evaluate(()=>window.scrollTo(0,0));await shot("learn");
    await main("Practice");await p.locator("#nc-category").selectOption({label:"Binary Search"});await shot("catalog");
    await p.locator(".nc-row button").first().click();await shot("question");
    await button("Start my attempt").click();await p.locator("#scratch").fill("Track a closed search interval and test the last remaining candidate.");await shot("attempt");
    await button("Solutions").click();await p.getByRole("heading",{name:"NeetCode approach comparison"}).waitFor();
    const method=p.locator("#solution-host details").first();await method.locator("summary").first().click();await shot("solution",method);
    await button("Review").click();await p.getByLabel("Mistake category").fill("Boundary");await p.getByLabel("Correction and example").fill("A one-element interval can still contain the target.");await button("Save mistake").click();await shot("review");
    await main("Progress");await shot("progress");await button("Accuracy lab").click();await p.locator(".lab-method summary").first().click();await shot("accuracy");
    await main("Practice");await button("Playground").click();await p.locator("[data-source]").fill("SELECT c.name, COUNT(i.id) AS interviews\nFROM candidates AS c\nLEFT JOIN interviews AS i ON i.candidate_id = c.id\nGROUP BY c.id\nORDER BY c.id;");
    await p.locator("[data-check]").click();await p.getByText("Result matches the exercise fixture.").waitFor();await shot("sql",p.locator(".playground"));
    await p.locator("[data-lang]").selectOption("cpp");await p.locator("[data-source]").fill("#include <iostream>\nint main() { std::cout << -1; }");await p.locator("[data-check]").click();await p.getByText(/Smallest failing fixture/).waitFor();await shot("runner",p.locator(".playground"));
    await button("Study tools").click();
    for(const [tab,name] of [["Revision","recall"],["Mistakes","mistakes"],["Mastery","mastery"],["Search","search"],["Plan repair","repair"],["Mock interview","mock"],["Portfolio","portfolio"]]){
      await button(tab).click();
      if(tab==="Search")await p.locator(".studio-body input").fill("JDBC");
      if(tab==="Plan repair"){await p.getByLabel("Daily study budget in minutes").fill("180");await button("Preview moves").click();}
      if(tab==="Mock interview")await button("Begin interview").click();
      if(tab==="Portfolio"){await p.getByLabel("Project or milestone").fill("JDBC transaction demo");await p.getByLabel("Evidence, repository links and decisions").fill("Tested rollback after a failed interview insert.");await button("Add evidence").click();}
      await shot(name);
    }
    await button("Notes").click();await p.locator("#notes").fill("Retest binary search with one remaining element.");await shot("notes");
    await button("Ask My Journey").click();await p.locator("[data-prompt]").fill("In one sentence, what is an edge case for binary search?");await p.locator("[data-send]").click();
    await p.waitForFunction(()=>document.querySelector("[data-stop]").disabled && /qwen/.test(document.querySelector(".tutor-pane [role=status]").textContent),null,{timeout:150000});
    await shot("tutor");await p.locator("[data-close]").click();
    await button("Settings").click();await p.locator(".ollama-setup summary").click();await p.locator("[data-specs]").filter({hasText:/RAM/}).waitFor();await shot("models",p.locator(".model-picker"));await p.evaluate(()=>window.scrollTo(0,0));await shot("settings");
    await main("Practice");await button("Interview drills").click();await button("Reveal worked answer").click();await shot("drills");await button("Platforms").click();await shot("platforms");
  } finally {await app.close();}
}
~~~
