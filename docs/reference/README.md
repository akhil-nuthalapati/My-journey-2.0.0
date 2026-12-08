# Function and module reference

Each function, nested helper and inline callback has its own page with parameters, exact source, and observable operations. Callbacks are identified by their binding or caller and source line. Database contents and bundled Java/C++ examples are indexed as assets. Screenshots show the enclosing feature; background operations have no separate visual output.

[Full file and data inventory](inventory.md) · [Feature guide](../features/README.md)

| Module | Functions | Responsibility |
| --- | ---: | --- |
| [src/main/code-runner.cjs](src-main-code-runner/README.md) | 17 | Compiles and runs a submitted program with isolated WSL processes and limits. |
| [src/main/desktop.cjs](src-main-desktop/README.md) | 25 | Owns the Electron window, protected IPC requests, SQLite row, external web views and file dialogs. |
| [src/main/ollama-setup.cjs](src-main-ollama-setup/README.md) | 8 | Estimates machine fit and manages user-initiated Ollama installation and model pulls. |
| [src/main/preload.cjs](src-main-preload/README.md) | 7 | Exposes the allowlisted Electron IPC methods and three event subscriptions to the local renderer. |
| [src/main/solutions.cjs](src-main-solutions/README.md) | 16 | Resolves offline editorial files, fetches statements and writes validated model drafts to disk. |
| [src/main/study-services.cjs](src-main-study-services/README.md) | 40 | Validates backup data, dispatches isolated code runs and streams or cancels tutor responses. |
| [src/renderer/app.js](src-renderer-app/README.md) | 125 | Main workspace routes, task actions, dialogs, render cycle and navigation history. |
| [src/renderer/atmosphere.js](src-renderer-atmosphere/README.md) | 3 | Full-window decorative motifs respond to the active subject and motion settings. |
| [src/renderer/chapters.js](src-renderer-chapters/README.md) | 11 | Independent chapters merge and deduplicate inherited exercises by problem URL. |
| [src/renderer/companions.js](src-renderer-companions/README.md) | 22 | Subject-specific SVG figures respond to pointer and focus events. |
| [src/renderer/curriculum.js](src-renderer-curriculum/README.md) | 3 | Defines monthly milestones, the dated task seed and source links. |
| [src/renderer/dsa-library.js](src-renderer-dsa-library/README.md) | 0 | Offline DSA subject definitions, points, exercises and source URLs. |
| [src/renderer/forest.js](src-renderer-forest/README.md) | 11 | Earlier optional WebGL forest rendering implementation; current screens use the 2D theme system. |
| [src/renderer/model-picker.js](src-renderer-model-picker/README.md) | 15 | Model discovery, selection, hardware fit and setup controls. |
| [src/renderer/neetcode.js](src-renderer-neetcode/README.md) | 24 | Searchable practice catalog, progress filters, saved view position and recorded verification evidence. |
| [src/renderer/platforms.js](src-renderer-platforms/README.md) | 2 | Platform URLs and the practice launch/lookup interface. |
| [src/renderer/playground.js](src-renderer-playground/README.md) | 21 | Builds the SQL or compiler editor, saves scripts and displays live execution results. |
| [src/renderer/practice-workspace.js](src-renderer-practice-workspace/README.md) | 24 | Routes a problem through question, attempt, hints, solutions, playground and review. |
| [src/renderer/practice.js](src-renderer-practice/README.md) | 6 | Interview drill catalog, response form and worked rubric. |
| [src/renderer/solution-page.js](src-renderer-solution-page/README.md) | 10 | Displays editorial and generated methods in the selected language and requests new local drafts. |
| [src/renderer/sql-worker.js](src-renderer-sql-worker/README.md) | 3 | Executes learner SQL against a fresh in-memory fixture and posts result sets or errors. |
| [src/renderer/study-assistant.js](src-renderer-study-assistant/README.md) | 39 | Retrieves local passages, assembles context, streams tutor text and schedules recall. |
| [src/renderer/study-studio.js](src-renderer-study-studio/README.md) | 41 | Revision, mistakes, search, mastery, repair previews, mock interviews and portfolio records. |
| [src/renderer/study.js](src-renderer-study/README.md) | 24 | Upgrades old task data and renders chapters, concepts, lesson notes and questions. |
| [src/renderer/subject-library.js](src-renderer-subject-library/README.md) | 0 | Backend and fundamentals lesson content, sources and completion prompts. |
| [src/renderer/systems-library.js](src-renderer-systems-library/README.md) | 0 | Systems subject content, worked explanations, source links and questions. |
| [src/renderer/tour.js](src-renderer-tour/README.md) | 7 | Accessible walkthrough, next/back/skip controls and original-route restoration. |
| [src/renderer/tracks.js](src-renderer-tracks/README.md) | 1 | Subject grouping, original array lessons and palette definitions. |
| [src/renderer/workspace-tools.js](src-renderer-workspace-tools/README.md) | 10 | Preview and undo support for planning, and deterministic workspace merge rules. |
| [src/renderer/worlds.js](src-renderer-worlds/README.md) | 8 | Applies the active subject palette, previews themes and configures ambient illustration. |
| [scripts/build-editorials.py](scripts-build-editorials/README.md) | 3 | Fetches Doocs articles and extracts paired implementations with attribution. |
| [scripts/capture-docs.cjs](scripts-capture-docs/README.md) | 8 | Automates documentation screenshots in a disposable Electron profile. |
| [scripts/document-reference.mjs](scripts-document-reference/README.md) | 20 | Builds the offline source, function, IPC and corpus indexes from project files. |
| [scripts/import-neetcode.py](scripts-import-neetcode/README.md) | 2 | Reads upstream NeetCode articles, pairs language methods and builds the local index. |
| [scripts/neetcode_extras.py](scripts-neetcode_extras/README.md) | 3 | Provides additional authored approaches used during the editorial import. |
| [scripts/verify-neetcode.py](scripts-verify-neetcode/README.md) | 1 | Compiles release fixtures and writes recorded Binary Search evidence. |
| [tests/smoke.cjs](tests-smoke/README.md) | 14 | Checks core flows and migration against a disposable study profile. |
| [tests/test-study-tools.cjs](tests-test-study-tools/README.md) | 18 | Exercises both playgrounds, live Ollama, study tools and restore paths. |

38 modules and 592 function definitions indexed.
