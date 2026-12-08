# My Journey 1.8.0 · Release and bug report

## Distribution

Share **My Journey Setup 1.8.0.exe**. This is a full Windows x64 installer containing the app, Electron runtime, native SQLite support, UI assets, and bundled reference library. The installed app's executable inside win-unpacked relies on its neighboring files. Personal study records, bookmarks, generated drafts and Ollama models are stored separately from the installer.

Test environment: Windows 11 x64. Tests launched the packaged executable with an isolated profile. The installer was built successfully. A fresh physical machine, a clean Windows VM, the interactive installation wizard, other operating systems, and enterprise policy configurations were not tested. This build is unsigned; Windows may show a publisher warning.

## Fixed during release testing

| Issue | Resolution | Retest |
|---|---|---|
| Clicking Display full question caused a rerender before the response could reach the visible panel. | Stop the page-level button event from propagating to the global task handler. Apply the same fix to Generate. | The packaged app loaded the Sort Colors statement and examples. |
| A local model returned incomplete approach data under free-form JSON generation. | Request a structured three-entry response and check all explanation and code fields before saving. | A local qwen3.5:4b run generated three paired Java/C++ entries for a custom exercise. |
| Eight LeetCode reference records were missing one or both languages from the primary collection. | Supplement the missing records with MIT-licensed implementations and original explanations. | Catalog validation found paired code for every built-in problem. |

## Verified

- 805 distinct built-in problems have offline Java and C++ reference code: 797 LeetCode problems and eight other platform problems. 1,048 paired approach records; reference counts vary by problem.
- The Sort Colors brute, counting and one-pass implementations compiled in both languages. Each passed all 1,093 arrays of lengths zero to six over the alphabet {0,1,2}.
- Packaged UI tests passed for solution navigation, full-question retrieval, solved tracking, custom links, interview attempts and reveal, mistake capture, settings, local storage migration, restart persistence, and full-window browsing. The release test also received live GitHub and LeetCode lookup responses.
- Exercises include OOP tracing, LLD and HLD design briefs, network diagnosis, quantitative aptitude, verbal analysis, logical deductions, backend concurrency, and DSA pattern selection.

## Known limitations

- Only a sample of the algorithm implementations was compiled and tested. Most references are attributed editorial examples. Code that uses a platform's Node or TreeNode assumes its judge-provided type. Some entries are callable cores requiring input/output wrappers.
- Three independently tested brute/better/best alternatives are not precomputed for every problem. The optional generator creates a draft; equivalent tiers are possible when a distinct improvement does not exist. There is no embedded judge to certify generated code.
- Ollama with a locally installed model is required for generating new comparisons. qwen3.5:4b was tested. A missing model, timeout or malformed output is reported; saved references remain usable.
- Full LeetCode statements load online. Text extraction omits diagrams and rich formatting; the original page is available for those. Private course exercises need a pasted statement for generation, or a provider login to view the original.
- The interview lab uses example exercises, revealable rubrics, self-reported outcomes and a mistake notebook. Automatic grading, a comprehensive prerequisite graph, and enforced per-drill timers remain future work.

## Integrity
Installer size: 123946732 bytes. SHA-256: A463018D862936B561D45DA8949104614AE8D6C7F681C9D3E6D5B51DA6CEC55C
