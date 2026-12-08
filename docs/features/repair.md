# Plan repair and undo

Set a daily budget and choose to fill time or spread work. Inspect the proposed dates before applying changes.

## Implementation

Repair counts existing daily load and considers overdue tasks over seven days. Oversized tasks remain unplaced. Undo checks that each task still has its proposed date.

[workspace-tools.js](../../src/renderer/workspace-tools.js) · [study-studio.js](../../src/renderer/study-studio.js)

## Desktop output

![repair view in My Journey](../images/repair.png)

[Function reference](../reference/README.md) · [All features](README.md)
