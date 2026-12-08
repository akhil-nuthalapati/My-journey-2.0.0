# state.bookmarks.some callback

[Module](README.md) · [Source at line 808](../../../src/renderer/app.js#L808)

Callback supplied to state.bookmarks.some inside document.onclick.

**Inputs** <code>x</code>

**Enclosing function** <code>document.onclick</code>

**Return expressions** <code>x[1] === webURL</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(x) => x[1] === webURL
~~~
