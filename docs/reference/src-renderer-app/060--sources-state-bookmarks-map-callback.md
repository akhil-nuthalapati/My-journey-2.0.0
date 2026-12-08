# [...sources, ...state.bookmarks] .map callback

[Module](README.md) · [Source at line 360](../../../src/renderer/app.js#L360)

Callback supplied to [...sources, ...state.bookmarks]
      .map inside browser.

**Inputs** <code>[name, url]</code>

**Enclosing function** <code>browser</code>

**Calls** <code>button</code>

**Return expressions** <code>button(name, "link", url)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([name, url]) => button(name, "link", url)
~~~
