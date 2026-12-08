# browser

[Module](README.md) · [Source at line 345](../../../src/renderer/app.js#L345)

Produces <code>'&lt;div class="row"&gt;' + button("← My Journey", "exit-viewer") + button("←", "webBack") + button("→", "webForward") + butt…</code>.

**Inputs** No explicit parameters.

**Calls** <code>button</code>, <code>escape</code>, <code>[...sources, ...state.bookmarks]</code>

**Return expressions** <code>'&lt;div class="row"&gt;' + button("← My Journey", "exit-viewer") + button("←", "webBack") + button("→", "webForward") + butt…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function browser() {
  return (
    '<div class="row">' +
    button("← My Journey", "exit-viewer") +
    button("←", "webBack") +
    button("→", "webForward") +
    button("↻", "webReload") +
    '<input id="url" placeholder="Search the web or enter an address" value="' +
    escape(webURL) +
    '"><select id="engine"><option>DuckDuckGo</option><option>Bing</option></select>' +
    button("Go", "go") +
    button("Bookmark", "bookmark") +
    button("Library", "library") +
    '</div><div id="web" class="panel"><h2>Research library</h2><p>Choose a reference or enter a query to go online.</p>' +
    [...sources, ...state.bookmarks]
      .map(([name, url]) => button(name, "link", url))
      .join(" ") +
    "</div>"
  );
}
~~~
