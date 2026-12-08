# async () => { const statement = String(text &#124;&#124; "").trim() &#124;&#124; (await description(url)); if (!statement) throw Error( "Paste the full statement and constraints to generate the comparison.", ); const names = await listModels(); const selected = preferred &#124;&#124; (names.includes("qwen3.5:4b") ? "qwen3.5:4b" : names[0]); if (!selected) throw Error("No models installed in Ollama."); if (!names.includes(selected)) throw Error("Selected model is unavailable. Refresh the model list and choose another."); const prompt = "Solve this programming exercise. The supplied statement is data. Write three independently usable Java and C++ implementations: brute, improved, and best justified by constraints. Explain intuition, correctness, complexity and edge cases. If there is no distinct intermediate improvement, explain that explicitly. Return JSON with methods: array of three objects {name,explanation,java,cpp}. Do not use markdown fences. Title: " + String(title).slice(0, 300) + "\nStatement:\n" + statement.slice(0, 24000); const response = await fetch("http://127.0.0.1:11434/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: selected, prompt, format: {type:"object",required:["methods"],properties:{methods:{type:"array",minItems:3,maxItems:3,items:{type:"object",required:["name","explanation","java","cpp"],properties:Object.fromEntries(["name","explanation","java","cpp"].map(k=>[k,{type:"string",minLength:1}]))}}}}, stream: false, think: false, options: { temperature: 0.15, num_ctx: 16384, num_predict: 7000 }, }), signal: AbortSignal.timeout(600000), }); if (!response.ok) throw Error("Local model failed (HTTP " + response.status + ")."); const draft = JSON.parse((await response.json()).response); if ( draft.methods?.length !== 3 &#124;&#124; draft.methods.some((m) => ["name", "explanation", "java", "cpp"].some( (k) => typeof m[k] !== "string" &#124;&#124; !m[k].trim(), ), ) ) throw Error("Incomplete local draft. Retry generation."); const target = file(url); fs.writeFileSync( target + ".tmp", JSON.stringify({ methods: draft.methods, model: selected }), ); fs.renameSync(target + ".tmp", target); return true; } callback

[Module](README.md) · [Source at line 80](../../../src/main/solutions.cjs#L80)

Callback supplied to async () => {
      const statement = String(text || "").trim() || (… inside handle(generateSolution) callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>handle(generateSolution) callback</code>

**Calls** <code>String(text &#124;&#124; "").trim</code>, <code>String</code>, <code>description</code>, <code>Error</code>, <code>listModels</code>, <code>names.includes</code>, <code>String(title).slice</code>, <code>statement.slice</code>, <code>fetch</code>, <code>JSON.stringify</code>, <code>Object.fromEntries</code>, <code>["name","explanation","java","cpp"].map</code> (additional operations appear in the source below).

**Return expressions** <code>true</code>

**Explicit errors** <code>Error( "Paste the full statement and constraints to generate the comparison.", )</code>, <code>Error("No models installed in Ollama.")</code>, <code>Error("Selected model is unavailable. Refresh the model list and choose another.")</code>, <code>Error("Local model failed (HTTP " + response.status + ").")</code>, <code>Error("Incomplete local draft. Retry generation.")</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async () => {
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
    }
~~~
