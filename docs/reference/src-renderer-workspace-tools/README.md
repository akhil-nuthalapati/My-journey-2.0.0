# workspace-tools.js

Preview and undo support for planning, and deterministic workspace merge rules.

[Complete source](../../../src/renderer/workspace-tools.js) · [All modules](../README.md)

![Representative repair screen](../../images/repair.png)

- [previewRepair · line 1](001-previewrepair.md)
- [key · line 3](002-key.md)
- [tasks.filter callback · line 6](003-tasks-filter-callback.md)
- [tasks.filter(t=>!t.done&&t.date<today).sort callback · line 6](004-tasks-filter-t-t-done-t-date-today-sort-callback.md)
- [moves.some callback · line 12](005-moves-some-callback.md)
- [mergeWorkspace · line 17](006-mergeworkspace.md)
- [byId · line 18](007-byid.md)
- [\[...b,...a\].map callback · line 18](008--b-a-map-callback.md)
- [\[...incoming.bookmarks,...existing.bookmarks\].map callback · line 22](009--incoming-bookmarks-existing-bookmarks-map-callback.md)
- [\[...(incoming.customLinks?.\[k\]&#124;&#124;\[\]),...(existing.customLinks?.\[k\]&#124;&#124;\[\])\].map callback · line 24](010--incoming-customlinks-k-existing-customlinks-k-map-cal.md)
