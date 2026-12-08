# Research and practice platforms

Open a platform in a full-screen web view, look up a GitHub repository or LeetCode slug, or search via Research. Escape returns to the workspace.

## Implementation

Electron manages isolated web views, navigation history, bounds and address notifications. GitHub repository search and LeetCode GraphQL return display names and URLs. These actions need connectivity.

[platforms.js](../../src/renderer/platforms.js) · [app.js](../../src/renderer/app.js)

## Desktop output

![platforms view in My Journey](../images/platforms.png)

[Function reference](../reference/README.md) · [All features](README.md)
