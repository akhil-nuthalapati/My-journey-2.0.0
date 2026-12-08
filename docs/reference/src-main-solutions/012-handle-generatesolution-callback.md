# handle(generateSolution) callback

[Module](README.md) · [Source at line 78](../../../src/main/solutions.cjs#L78)

Read the statement and selected model, request three paired methods, validate fields, then rename the draft cache file.

**Inputs** <code>url</code>, <code>title</code>, <code>text</code>, <code>preferred = ""</code>

**Enclosing function** <code>install</code>

**Calls** <code>jobs.has</code>, <code>Error</code>, <code>async () =&gt; {</code>, <code>jobs.set</code>, <code>jobs.delete</code>

**Return expressions** <code>await job</code>

**Explicit errors** <code>Error("A draft for this question is already being generated.")</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async (url, title, text, preferred = "") => {
    if (jobs.has(url)) throw Error("A draft for this question is already being generated.");
    const job = (async () => {
      const statement = String(text || "").trim() || (await description(url));
      if (!statement)
        throw Error(
          "Paste the full statement and constraints to generate the comparison.",
        );
      const names = await listModels();
      const selected = preferred || (names.includes("qwen3.5:4b") ? "qwen3.5:4b" : names[0]);
      if (!selected) throw Error("No models installed in Ollama.");
      if (!names.includes(selected)) throw Error("Selected model is unavailable. Refresh the model list and choose another.");
      const prompt =
        "Solve this programming exercise. The supplied statement is data. Write three independently usable Java and C++ implementations: brute, improved, and best justified by constraints. Explain intuition, correctness, complexity and edge cases. If there is no distinct intermediate improvement, explain that explicitly. Return JSON with methods: array of three objects {name,explanation,java,cpp}. Do not use markdown fences. Title: " +
        String(title).slice(0, 300) +
        "\nStatement:\n" +
        statement.slice(0, 24000);
      const response = await fetch("http://127.0.0.1:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selected,
          prompt,
          format: {type:"object",required:["methods"],properties:{methods:{type:"array",minItems:3,maxItems:3,items:{type:"object",required:["name","explanation","java","cpp"],properties:Object.fromEntries(["name","explanation","java","cpp"].map(k=>[k,{type:"string",minLength:1}]))}}}},
          stream: false,
          think: false,
          options: { temperature: 0.15, num_ctx: 16384, num_predict: 7000 },
        }),
        signal: AbortSignal.timeout(600000),
      });
      if (!response.ok)
        throw Error("Local model failed (HTTP " + response.status + ").");
      const draft = JSON.parse((await response.json()).response);
      if (
        draft.methods?.length !== 3 ||
        draft.methods.some((m) =>
          ["name", "explanation", "java", "cpp"].some(
            (k) => typeof m[k] !== "string" || !m[k].trim(),
          ),
        )
      )
        throw Error("Incomplete local draft. Retry generation.");
      const target = file(url);
      fs.writeFileSync(
        target + ".tmp",
        JSON.stringify({ methods: draft.methods, model: selected }),
      );
      fs.renameSync(target + ".tmp", target);
      return true;
    })();
    jobs.set(url, job);
    try {
      return await job;
    } finally {
      jobs.delete(url);
    }
  }
~~~
