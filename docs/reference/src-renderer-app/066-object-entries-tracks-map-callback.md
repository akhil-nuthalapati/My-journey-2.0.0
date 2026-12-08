# Object.entries(tracks) .map callback

[Module](README.md) · [Source at line 417](../../../src/renderer/app.js#L417)

Callback supplied to Object.entries(tracks)
        .map inside render.

**Inputs** <code>[g, names]</code>

**Enclosing function** <code>render</code>

**Calls** <code>chapters.map</code>, <code>names.map</code>, <code>escape</code>, <code>entries</code>

**Return expressions** <code>'&lt;optgroup label="' + escape(g) + '"&gt;' + entries .map( ([n, i]) =&gt; '&lt;option value="' + escape(studyRoute(g, i)) + '"&gt;' …</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([g, names]) => {
          const entries =
            g === "DSA practice"
              ? chapters.map((item, i) => [item.name, -i - 1])
              : names.map((n) => [n, library.findIndex((s) => s.name === n)]);
          return (
            '<optgroup label="' +
            escape(g) +
            '">' +
            entries
              .map(
                ([n, i]) =>
                  '<option value="' +
                  escape(studyRoute(g, i)) +
                  '">' +
                  escape(n) +
                  "</option>",
              )
              .join("") +
            "</optgroup>"
          );
        }
~~~
