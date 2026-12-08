# ["DuckDuckGo", "Bing"] .map callback

[Module](README.md) · [Source at line 554](../../../src/renderer/app.js#L554)

Callback supplied to ["DuckDuckGo", "Bing"]
          .map inside render.

**Inputs** <code>n</code>

**Enclosing function** <code>render</code>

**Return expressions** <code>"&lt;option " + (state.preferences.engine === n ? "selected" : "") + "&gt;" + n + "&lt;/option&gt;"</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(n) =>
              "<option " +
              (state.preferences.engine === n ? "selected" : "") +
              ">" +
              n +
              "</option>"
~~~
