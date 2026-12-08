# Storage and data model

## Persistent study workspace

The main process opens `journey.sqlite` under Electron’s `app.getPath("userData")`. On a normal Windows profile this is typically under the roaming application-data directory for My Journey. Tests override the profile directory. All learner records share one JSON document. There are no separate relational tables for tasks, subjects, chats or projects.

~~~sql
CREATE TABLE IF NOT EXISTS workspace(id INTEGER PRIMARY KEY, data TEXT NOT NULL);
SELECT data FROM workspace WHERE id=1;
INSERT OR REPLACE INTO workspace VALUES(1,?);
~~~

The parameter is `JSON.stringify(data)`. Reading parses that text and returns the object to the renderer. A new profile starts with 365 days of seeded tasks, anchored to December 6, 2026. The legacy migration matches eligible seeded DSA tasks by date, title and neighbor while preserving user edits. [Storage handlers](../src/main/desktop.cjs) · [Seed](../src/renderer/curriculum.js) · [Migration](../src/renderer/study.js)

| Key | Shape / identity | Written or read by |
| --- | --- | --- |
| version | Integer workspace format, currently 2 | Migration, import validation |
| tasks | Array keyed by UUID; title, track, local date, minutes, completion and optional pattern/URL | Today, Planner, Roadmap and repair |
| end | Focus-session ending timestamp when active | Timer and Today clock |
| notes, bookmarks | Text plus pairs of display title and HTTP(S) URL | Notes, browser and tutor |
| preferences | Focus length, search engine, motion, scenery, theme behavior, default/last subject, reading preset, last lesson/attempt, model, solution language and tour state | Settings, routing, reader and model picker |
| reviewed | Boolean dictionary keyed by a problem URL or lesson review key | Solved counters, filters and concept tracking |
| customLinks | Chapter name → array of title, URL, optional exercise statement | Attach course problem, solution page |
| problemWork | Problem URL → title, attempt text, optional cached statement, read/saved/revision flags | Problem workspace, Progress |
| practice | Selected interview drill and per-title responses, mistakes and outcome | Interview drills |
| playgrounds | Problem URL or standalone key → selected language, selected SQL lab, scripts by language/exercise, standard input | Code and SQL editors |
| studio.recall | Problem URL → title, self-rating, interval and due date | Review, Today, recall queue |
| studio.mastery | Lesson route → concept title and mastery label | Learn and Study tools |
| studio.mistakes | UUID, title, category, correction text, originating route | Mistake notebook and search |
| studio.projects | UUID, title, evidence and optional small embedded screenshot/text attachment | Portfolio |
| studio.chats | Conversation UUID, title, ordered messages with roles, content and optional model/source links | Ask My Journey |
| studio.mocks | Interview UUID, role, exercise, deadline, current draft, submitted answers and finished flag | Timed interview and transcript |
| studio.lastRepair | Task ID, title and previous/proposed dates for applied moves | Conditional undo |

This abbreviated example shows the link between an attempt and its recall date. Both keys identify the same problem.

~~~json
{
  "version": 2,
  "problemWork": {
    "https://leetcode.com/problems/binary-search/": {
      "title": "Binary Search", "attempt": "Test the final candidate.", "revision": true
    }
  },
  "studio": {
    "recall": {
      "https://leetcode.com/problems/binary-search/": {
        "title": "Binary Search", "rating": "Used a hint", "interval": 2, "due": "2026-12-10"
      }
    }
  }
}
~~~

## SQL exercise database

Each Run creates a fresh in-memory SQLite database in a worker, enables foreign keys, seeds four candidates and four interviews, executes the submitted statements, and closes the database. The editor text persists through the workspace snapshot. DDL, inserts and transaction effects last only for the run.

~~~sql
CREATE TABLE candidates(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
CREATE TABLE interviews(id INTEGER PRIMARY KEY,candidate_id INTEGER REFERENCES candidates(id),score INTEGER);
~~~

The documented LEFT JOIN returns Asha 2, Noor 1, Ravi 0, and Meera 1. Meera’s interview has a NULL score. Counting its interview ID still counts that interview. [Worker and seed](../src/renderer/sql-worker.js)

![Actual join exercise with result grid](images/sql.png)

## Other data stores

- **Offline library.** Renderer data modules and JSON ship with the application. Bundled method files in `public/neetcode` and `public/solutions` are copied into the renderer distribution. The data inventory lists each file, its shape and method count. [Inventory](reference/inventory.md)
- **Generated drafts.** The main process hashes the URL with SHA-256 and stores `{methods, model}` in `userData/solutions/<hash>.json`. A temporary file is renamed after validation. Reading the same URL reuses its cached draft.
- **Models.** Ollama manages its own weights. Selecting a model stores its name in preferences. Installing a model does not insert weights into SQLite.
- **Backup.** Export writes the workspace JSON row. It carries notes, attempts and embedded portfolio evidence. Model weights, cached draft files, the application binary, and static editorials are outside that export. A pre-migration or pre-replacement JSON file is retained under user data when applicable.
- **Restore.** Import limits files to 40 MiB and checks the supported version, typed records, URL protocols and disallowed object keys. Merge uses stable IDs and favors existing records on conflicts. Replace saves a recovery copy before upserting the new snapshot. [Merge implementation](../src/renderer/workspace-tools.js) · [Import checks](../src/main/study-services.cjs)
## Bundled collections in version 2.0.0

| File or directory | Key and value | How the application uses it |
| --- | --- | --- |
| [neetcode-index.json](../src/data/neetcode-index.json) | 150 records with title, category, difficulty, LeetCode slug and approach count | Builds the searchable question catalog and next-unsolved route. |
| [practice-briefs.json](../src/data/practice-briefs.json) | 150 slugs mapped to offline question briefs | Opens a question even when the original platform is unavailable. |
| [chapter-problems.json](../src/data/chapter-problems.json) | 12 chapter groups with pattern-specific exercises | Supplements the base DSA curriculum before URL deduplication. |
| [chapter-notes.json](../src/data/chapter-notes.json) | 12 chapter groups with pattern points and questions | Populates the Learn reader and completion prompts. |
| [difficulty-map.json](../src/data/difficulty-map.json) | 801 problem URLs mapped to difficulty labels | Supplies difficulty badges in chapter practice lists. |
| [accuracy-results.json](../src/data/accuracy-results.json) | Problem slug → method → language → passed, total, sample and failure | Provides the Accuracy Lab results and implementation-level test badges. |
| [public/neetcode](../public/neetcode) | 150 slug-named JSON files plus the upstream license | Each file carries paired Java/C++ methods with names, explanations and source credit. |
| [public/solutions](../public/solutions) | 798 JSON assets plus two license notices | LeetCode slugs resolve to reference files. Other supported URLs resolve through the platform-cores dictionary. |
| [Subject definitions](../src/renderer/subject-library.js), [systems definitions](../src/renderer/systems-library.js), [DSA definitions](../src/renderer/dsa-library.js) | Subject/chapter, concept, points, questions and source links | These read-only modules supply the initial curriculum. Personal progress is joined by URL or concept key at render time. |

For example, selecting Binary Search resolves the catalog slug to the same URL used for the learner’s attempted, solved and recall records. The main process reads a slug-named editorial file and the draft cache independently. The SQL exercise IDs and learner task IDs live in different stores and have no join relationship.
