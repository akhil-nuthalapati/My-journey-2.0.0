# Settings, guide and backups

Change focus length, search engine, theme behavior, scenery and reading motion. Replay or skip the guide. Export a backup or preview a merge or replacement.

## Implementation

Subject themes apply to the whole workspace. The tour restores the original navigation state. Replacing a workspace writes a recovery copy before updating SQLite. [Storage format](../database.md)

[worlds.js](../../src/renderer/worlds.js) · [atmosphere.js](../../src/renderer/atmosphere.js) · [companions.js](../../src/renderer/companions.js) · [tour.js](../../src/renderer/tour.js)

## Desktop output

![settings view in My Journey](../images/settings.png)

![guide view in My Journey](../images/guide.png)

[Function reference](../reference/README.md) · [All features](README.md)
