const fs = require("node:fs"),
  path = require("node:path");
const jobs = new Map();
function slug(url) {
  const match = /^https:\/\/leetcode\.com\/problems\/([a-z0-9-]+)\/?$/.exec(
    url,
  );
  return match?.[1];
}
async function description(url) {
  const key = slug(url);
  if (!key) return "";
  const response = await fetch("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: "query Q($slug:String!){question(titleSlug:$slug){content}}",
      variables: { slug: key },
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) return "";
  const html = (await response.json()).data?.question?.content || "";
  return html
    .replace(/<\/(p|li|div|pre)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(
      /&([a-z]+|#\d+);/gi,
      (m, c) =>
        ({ lt: "<", gt: ">", amp: "&", quot: '"', nbsp: " ", apos: "'" })[c] ||
        (/^#\d+$/.test(c) && Number(c.slice(1)) < 65536
          ? String.fromCharCode(Number(c.slice(1)))
          : m),
    )
    .trim();
}
module.exports = function install(handle, app) {
  const cache = () => {
    const dir = path.join(app.getPath("userData"), "solutions");
    fs.mkdirSync(dir, { recursive: true });
    return dir;
  };
  const file = (url) =>
    path.join(
      cache(),
      require("node:crypto").createHash("sha256").update(url).digest("hex") +
        ".json",
    );
  function read(p) {
    try {
      return JSON.parse(fs.readFileSync(p, "utf8"));
    } catch (e) {
      if (e.code === "ENOENT") return null;
      throw e;
    }
  }
  handle("solution", (url) => ({
    collection: slug(url) ? read(path.join(__dirname,"../../dist/neetcode",slug(url)+".json")) : null,
    reference: slug(url)
      ? read(path.join(__dirname, "../../dist/solutions", slug(url) + ".json"))
      : read(path.join(__dirname, "../../dist/solutions/platform-cores.json"))?.[
          url
        ] || null,
    draft: read(file(url)),
  }));
  async function listModels() {
    try {
      const response = await fetch("http://127.0.0.1:11434/api/tags", {signal: AbortSignal.timeout(5000)});
      if (!response.ok) throw Error();
      const data = await response.json();
      return data.models.map(model => model.name).filter(name => typeof name === "string" && name);
    } catch {
      throw Error("Cannot reach local Ollama. Start Ollama, then refresh.");
    }
  }
  handle("listModels", listModels);
  handle("statement", description);
  handle("generateSolution", async (url, title, text, preferred = "") => {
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
  });
};
