# Local LLM integration

**Ask My Journey** streams a conversation about the current task. **Generate three approaches** produces structured Java and C++ drafts. Opening an existing offline reference only reads bundled data.

![Live local tutor with a reply and selectable context](images/tutor.png)

## Discovery and selection

The main process calls `GET http://127.0.0.1:11434/api/tags`. The picker saves the selected name to `preferences.ollamaModel`. Automatic selection prefers `qwen3.5:4b` and falls back to the first available model. An explicitly selected model that disappears produces an error. The app can estimate fit from system RAM, free model-drive space and NVIDIA VRAM, offer Windows Package Manager installation, and use `POST /api/pull` after rechecking the recommended tier. The estimates describe capacity, not measured inference speed. [Picker](../src/renderer/model-picker.js) · [Setup service](../src/main/ollama-setup.cjs)

## Chat request lifecycle

1. The renderer captures a bounded excerpt of the open screen and relevant work. Retrieval tokenizes the learner’s query and scores local title and text matches. The index covers lessons, chapter notes, attempts, mistakes and project evidence.
2. The tutor shows the excerpts before sending. The learner can deselect sources, refresh matches and select a mode such as one hint, a practice variant, or feedback.
3. Main-process IPC verifies the sender, looks up the selected model, and constructs a system message with mode and context. Context is capped at 6,500 characters. Up to 12 recent messages are included, each limited to 1,600 characters.
4. `POST /api/chat` enables streaming with `num_ctx: 8192`, `num_predict: 800`, `temperature: 0.3` and thinking disabled. The service decodes newline-delimited JSON, including records split between network chunks. It forwards content deltas using the `tutor-text` event.
5. The renderer saves the conversation, model and source links. Stop aborts the active request. A 180-second watchdog also aborts it. The service rejects overlapping chat requests and clears its active controller on exit.

~~~javascript
const token = item.message?.content || "";
answer += token;
if (token) getWindow()?.webContents.send("tutor-text", token);
~~~

A source link identifies the material supplied to the model. Generated statements still need evaluation. The tutor produces text; schedule changes have a separate preview and apply workflow. [Retrieval and conversation UI](../src/renderer/study-assistant.js) · [Streaming and cancellation](../src/main/study-services.cjs)

## Structured answer generation

The service uses a pasted statement or fetches a recognized LeetCode statement. It sends the title, up to 24,000 statement characters and the requested teaching structure to `POST /api/generate`. The request specifies a JSON schema, three methods, temperature 0.15, a 16,384-token context setting and a ten-minute timeout. Each method must supply nonempty strings for `name`, `explanation`, `java` and `cpp`. Duplicate simultaneous jobs for the same URL are rejected.

After validation the app writes `{methods, model}` to a temporary file, then renames it to the SHA-256 URL cache key. Format validation checks structure. Compilation, sample execution and correctness testing are separate. A local-model draft is labelled separately from a bundled editorial or recorded release evidence. [Generation service](../src/main/solutions.cjs) · [Solution reader](../src/renderer/solution-page.js)

## Troubleshooting

| Symptom | Action |
| --- | --- |
| No models appear | Start Ollama, install a model if necessary, then refresh. |
| Selected model is unavailable | Select an installed name or automatic selection. |
| Chat cuts off | Check the status for cancellation, timeout or incomplete stream. Reopen the conversation for retained text. |
| Private course exercise has no statement | Paste its full requirements before generating a draft. |
| Generated answer fails an edge case | Inspect the constraints and execute a small counterexample. Binary Search has independent test fixtures. |
