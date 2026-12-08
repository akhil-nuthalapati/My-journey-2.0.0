# solutions.cjs

Resolves offline editorial files, fetches statements and writes validated model drafts to disk.

[Complete source](../../../src/main/solutions.cjs) · [All modules](../README.md)

![Representative solution screen](../../images/solution.png)

- [slug · line 4](001-slug.md)
- [description · line 10](002-description.md)
- [html .replace(/<\/(p&#124;li&#124;div&#124;pre)>&#124;<br\s*\/?>/gi, "\n") .replace(/<\[^>\]+>/g, "") .rep… · line 29](003-html-replace-p-li-div-pre-br-s-gi-n-replace-g-replace.md)
- [install · line 37](004-install.md)
- [cache · line 38](005-cache.md)
- [file · line 43](006-file.md)
- [read · line 49](007-read.md)
- [handle(solution) callback · line 57](008-handle-solution-callback.md)
- [listModels · line 66](009-listmodels.md)
- [data.models.map callback · line 71](010-data-models-map-callback.md)
- [data.models.map(model => model.name).filter callback · line 71](011-data-models-map-model-model-name-filter-callback.md)
- [handle(generateSolution) callback · line 78](012-handle-generatesolution-callback.md)
- [async () => { const statement = String(text &#124;&#124; "").trim() &#124;&#124; (await description(url)); … · line 80](013-async-const-statement-string-text-trim-await-descripti.md)
- [\["name","explanation","java","cpp"\].map callback · line 101](014--name-explanation-java-cpp-map-callback.md)
- [draft.methods.some callback · line 113](015-draft-methods-some-callback.md)
- [\["name", "explanation", "java", "cpp"\].some callback · line 115](016--name-explanation-java-cpp-some-callback.md)
