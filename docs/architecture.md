# Architecture and stack

A renderer owns the working study state and renders one route at a time. Electron owns the filesystem, SQLite connection, web views, model requests, and compiler processes. Main-frame IPC connects them.

~~~mermaid
flowchart LR
    UI[Renderer and screens] --> Bridge[Preload API]
    Bridge --> Main[Electron main]
    Main --> DB[(journey.sqlite)]
    Main --> Cache[Draft cache]
    Main --> Ollama[Local Ollama]
    Main --> WSL[WSL and bubblewrap]
    Main --> Web[Sandboxed web views]
    UI --> Worker[SQL exercise worker]
    UI --> Library[Bundled catalog]
~~~

| Technology | Actual role |
| --- | --- |
| Electron 45, Chromium, Node.js | Native window, local runtime, desktop lifecycle and isolated browser views |
| JavaScript ES modules, HTML, CSS | DOM rendering, forms, route history, timers, chapter views, themes, responsive navigation |
| CommonJS and Electron IPC | Main process and preload handlers. The sandboxed renderer calls a limited API via `window.journey`. |
| Node `node:sqlite` | Persistent learner workspace in a local SQLite file |
| sql.js 1.17 / SQLite ASM build | Disposable SQL practice database in a web worker |
| Ollama HTTP API | Local model discovery, model download, streaming tutoring and structured solution generation |
| WSL, bubblewrap, bash, javac/java, g++ | Isolated compilation and execution, including fixed Binary Search regression cases |
| SVG, CSS animation, Web Animations API | Subject-specific scenery, pointer responses, guide and screen transitions |
| Three.js | Earlier optional forest renderer in the source tree. The current study screens use the 2D theme system. |
| Vite 7, electron-builder 26, NSIS | Build renderer assets, package the main process, create Windows x64 installer and portable executable |
| Playwright Core, Python, Node.js | Exercise native UI, import static corpora, generate evidence, capture documentation and index the source |

Exact dependency resolution is recorded in [package-lock.json](../package-lock.json).

## From click to storage

1. `index.html` loads the renderer entry. On startup it reads the workspace, seeds an empty profile or upgrades historical data, and renders Today.
2. Task, lesson and problem controls produce routes or actions. The route stack remembers catalog filters, planning date, month and vertical scroll for Back/Forward. Text rendered into generated markup passes through the app’s escaping helper.
3. Changes update the working object, then `save()` invokes `window.journey.save(state)`. The main process serializes the snapshot and upserts row 1.
4. Longer operations use separate paths. SQL runs in a worker. A native exercise launches WSL. Local chat sends incremental tokens over a preload event; the renderer retains completed conversation records.

## Desktop interfaces

| Requests / events | Input and outcome | Implementation |
| --- | --- | --- |
| load, save, backup, readBackup, restoreWorkspace | Workspace snapshot, file chooser, validation, recovery copy and replacement | [Window and storage](../src/main/desktop.cjs), [validation](../src/main/study-services.cjs) |
| solution, statement, listModels, generateSolution | URL and optional statement/model → offline methods, remote statement, model names or cached draft | [Solutions service](../src/main/solutions.cjs) |
| hardware, installOllama, ollamaDownloadPage, pullRecommended | Machine estimates, Windows installer or official download, allowlisted model pull | [Setup service](../src/main/ollama-setup.cjs) |
| tutor, stopTutor, tutor-text | Context and conversation → incremental tokens, completed answer or cancellation | [Study services](../src/main/study-services.cjs) |
| runCode | Language, complete source, input and fixture mode → output, pass count or failing input | [Native runner](../src/main/code-runner.cjs) |
| browse, platformLoad, browserAction, viewerMode, lookup, address, leave-viewer | Browser navigation, bounds, lookup results, fullscreen transitions and address notifications | [Desktop web views](../src/main/desktop.cjs) |

The main process checks both the sending web contents and main frame. External pages use a sandboxed WebContentsView with Node integration disabled. The local files, SQL worker and AI model each have a different lifetime. [Preload API](../src/main/preload.cjs) · [Database guide](database.md)
