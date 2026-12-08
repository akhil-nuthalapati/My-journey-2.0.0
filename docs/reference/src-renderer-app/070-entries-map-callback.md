# entries .map callback

[Module](README.md) · [Source at line 428](../../../src/renderer/app.js#L428)

Callback supplied to entries
              .map inside Object.entries(tracks)
        .map callback.

**Inputs** <code>[n, i]</code>

**Enclosing function** <code>Object.entries(tracks)
        .map callback</code>

**Calls** <code>escape</code>, <code>studyRoute</code>

**Return expressions** <code>'&lt;option value="' + escape(studyRoute(g, i)) + '"&gt;' + escape(n) + "&lt;/option&gt;"</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([n, i]) =>
                  '<option value="' +
                  escape(studyRoute(g, i)) +
                  '">' +
                  escape(n) +
                  "</option>"
~~~
