# My Journey

An offline-first Windows x64 study workspace for software engineering interview preparation. Plan a week, follow a subject chapter, attempt a problem, and bring it back for recall. Local Ollama integration adds a contextual tutor and Java/C++ solution drafting.

![Today screen with a scheduled study session](docs/images/today.png)

## Run the project

Use the project directory containing this README. Development was tested on Windows with Node.js 24, npm and Electron. The packaged app includes its own runtime.

~~~powershell
npm ci
npm start
~~~

| Task | Command or requirement |
| --- | --- |
| Production web assets | `npm run build` |
| Desktop smoke test from source, in PowerShell | Run `npm run build`, set `$env:JOURNEY_TEST_SOURCE='1'`, then run `npm run test:desktop` |
| Integrated study tools test | Run `npm run test:studio` after building. Requires a running local Qwen model and the WSL toolchain described below. |
| Regenerate screenshots | `node scripts/capture-docs.cjs` after building, with local Ollama and WSL available |
| Regenerate function and asset reference | `npm run docs:reference` with Python 3 on PATH |
| Signed installer | `npm run package` on the Windows signing machine |

SQL, the catalog, study notes, planning, and saved practice work run offline. The Java/C++ runner uses WSL, bubblewrap, GNU utilities, and a Linux JDK or g++. Chat and draft generation use a running Ollama server with an installed model. Online platform lookup, loading original problem statements, and downloading models require connectivity.

## Documentation

- [Feature guide with actual app screenshots](docs/features/README.md)
- [Architecture, stack and desktop interfaces](docs/architecture.md)
- [Database, content library and backup format](docs/database.md)
- [Local LLM integration and debugging](docs/llm.md)
- [Function-by-function implementation reference](docs/reference/README.md)
- [Complete source and data inventory](docs/reference/inventory.md)
- [Testing, signing, release files and GitHub handoff](docs/releasing.md)

## Repository map

| Directory | Responsibility |
| --- | --- |
| `src/main/` | Electron lifecycle, preload bridge, database, browser views, Ollama, code execution |
| `src/renderer/` | Screens, navigation, lesson and exercise definitions, workers and scene logic |
| `src/data/` | Structured problem indexes, chapter supplements, briefs, difficulty and test evidence |
| `src/styles/` | Layout, responsive rules, palettes, illustrations and motion |
| `public/` | Static offline editorials, their licenses, and the application logo |
| `assets/` | Windows application icon |
| `scripts/`, `tests/` | Content import, verification, documentation tools and Electron regression tests |
| `docs/` | Feature manuals, screenshots, design and implementation references |
| `release/` | Local signed downloads and packaging outputs, excluded from Git |

The package identifies the project license as ISC. Bundled third-party solutions retain their own source links and license notices. See the [NeetCode notice](public/neetcode/LICENSE.txt), [Doocs terms](public/solutions/LICENSE.txt), and [walkccc notice](public/solutions/MIT-walkccc.txt).
