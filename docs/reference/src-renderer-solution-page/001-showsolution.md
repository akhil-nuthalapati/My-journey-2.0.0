# showSolution

[Module](README.md) · [Source at line 3](../../../src/renderer/solution-page.js#L3)

Load references, verification labels and saved drafts for the selected exercise.

**Inputs** <code>host</code>, <code>url</code>, <code>title</code>, <code>context</code>

**Calls** <code>api.solution</code>, <code>Object.values(state.customLinks)</code>, <code>Object.values</code>, <code>new URL(url).pathname.split("/").filter(Boolean).pop</code>, <code>new URL(url).pathname.split("/").filter</code>, <code>new URL(url).pathname.split</code>, <code>escape</code>, <code>button</code>, <code>methods</code>, <code>pickerMarkup</code>, <code>host.querySelector</code>, <code>bindPicker</code>

**Assignments** <code>host.innerHTML</code>, <code>languageSelect.value</code>, <code>languageSelect.onchange</code>, <code>host.querySelector('[data-act="read-question"]').onclick</code>, <code>host.querySelector('[data-act="generate"]').onclick</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async function showSolution(host, url, title, context) {
  const { api, button, escape, state } = context;
  const data = await api.solution(url);
  if (!host.isConnected) return;
  const entry = Object.values(state.customLinks)
    .flat()
    .find((p) => p.url === url);
  const language=state.preferences.solutionLanguage || "java";
  const slug=new URL(url).pathname.split("/").filter(Boolean).pop();
  function languageBlock(m,set){
    const run=set===data.collection && evidence[slug]?.[m.name]?.[language];
    const label=run?run.passed+"/"+run.total+" checks passed":set===data.draft?"Generated draft · untested":"Reference · untested in this release";
    return "<small>"+escape(label)+"</small>"+(run?" "+button("View test evidence","nav","Accuracy lab"):"")+"<pre><code>"+escape(m[language])+"</code></pre>";
  }
  const methods = (set, credit) =>
    set.methods
      .map(
        (m) =>
          "<details><summary>" +
          escape(m.name) +
          '</summary><p class="reason">' +
          escape(m.explanation) +
          "</p>" +
          languageBlock(m,set) +
          "</details>",
      )
      .join("") + credit;
  host.innerHTML =
    '<label>Solution language<select id="solution-language"><option value="java">Java</option><option value="cpp">C++</option></select></label>' + "<h2>" +
    escape(title) +
    '</h2><div class="row">' +
    button("Display full question", "read-question") +
    button("Open original problem", "platform-result", url) +
    '</div><pre id="statement" hidden></pre>' +
    (data.collection ? '<section class="panel"><h3>NeetCode approach comparison</h3><p>'+(data.collection.methods.length===2 ? "Two documented approaches. Compare their time and space costs below." : "Expand an approach to study its intuition, complexity, Java and C++ implementations.")+'</p>'+methods(data.collection,escape(data.collection.credit)+" "+button("Source","platform-result",data.collection.source))+'</section>' : "") +
    '<section class="panel"><h3>Reference solutions</h3>' +
    (data.reference
      ? methods(
          data.reference,
          "<p>" +
            escape(
              data.reference.credit ||
                "Doocs LeetCode · CC BY-SA 4.0 · reformatted",
            ) +
            " " +
            button("Source", "platform-result", data.reference.source) +
            "</p>",
        )
      : "<p>No bundled reference for this exercise.</p>") +
    '</section><section class="panel"><h3>Brute → Better → Best</h3>' +
    (data.draft
      ? methods(
          data.draft,
          "<small>Local model draft · " +
            escape(data.draft.model) +
            " · verify against examples and constraints.</small>",
        )
      : "<p>Generate a local comparison with intuition, complexity and code in both languages. Drafts need testing.</p>") +
    '<label>Problem statement and constraints<textarea id="solution-input" placeholder="Required for private course problems">' +
    escape(entry?.statement || "") +
    "</textarea></label>" +
    pickerMarkup() + button("Generate three approaches", "generate") +
    '<p id="generation-status" role="status"></p></section>';
  const languageSelect=host.querySelector("#solution-language");
  languageSelect.value=language;
  languageSelect.onchange=async()=>{
    const opened=[...host.querySelectorAll("details[open]>summary")].map(n=>n.textContent);
    state.preferences.solutionLanguage=languageSelect.value;context.save();
    await showSolution(host,url,title,context);
    host.querySelectorAll("details>summary").forEach(n=>{if(opened.includes(n.textContent))n.parentElement.open=true;});
  };
  bindPicker(host, context);
  host.querySelector('[data-act="read-question"]').onclick = async (e) => {
    e.stopPropagation();
    const box = host.querySelector("#statement");
    box.hidden = false;
    box.textContent = "Loading statement…";
    try {
      box.textContent =
        entry?.statement ||
        (await api.statement(url)) ||
        "Use Open original problem for the complete statement and diagrams.";
    } catch {
      box.textContent =
        "The provider is unavailable. Use Open original problem or the saved statement.";
    }
  };
  host.querySelector('[data-act="generate"]').onclick = async (e) => {
    e.stopPropagation();
    const status = host.querySelector("#generation-status");
    e.target.disabled = true;
    status.textContent = "Generating with local Ollama…";
    try {
      await api.generateSolution(
        url,
        title,
        host.querySelector("#solution-input").value,
        state.preferences.ollamaModel,
      );
      if (host.isConnected) await showSolution(host, url, title, context);
    } catch (err) {
      status.textContent = err.message;
      e.target.disabled = false;
    }
  };
}
~~~
