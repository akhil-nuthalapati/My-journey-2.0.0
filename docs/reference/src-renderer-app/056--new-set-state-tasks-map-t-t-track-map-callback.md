# [...new Set(state.tasks.map((t) => t.track))] .map callback

[Module](README.md) · [Source at line 324](../../../src/renderer/app.js#L324)

Callback supplied to [...new Set(state.tasks.map((t) => t.track))]
          .map inside progress.

**Inputs** <code>s</code>

**Enclosing function** <code>progress</code>

**Calls** <code>state.tasks.filter</code>, <code>ts.filter</code>, <code>escape</code>

**Return expressions** <code>"&lt;p&gt;" + escape(s) + " · " + n + " / " + ts.length + '&lt;progress value="' + n + '" max="' + ts.length + '"&gt;&lt;/progress&gt;&lt;/p…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(s) => {
            const ts = state.tasks.filter((t) => t.track === s),
              n = ts.filter((t) => t.done).length;
            return (
              "<p>" +
              escape(s) +
              " · " +
              n +
              " / " +
              ts.length +
              '<progress value="' +
              n +
              '" max="' +
              ts.length +
              '"></progress></p>'
            );
          }
~~~
