# chapters .map callback

[Module](README.md) · [Source at line 279](../../../src/renderer/app.js#L279)

Callback supplied to chapters
          .map inside progress.

**Inputs** <code>pattern</code>, <code>i</code>

**Enclosing function** <code>progress</code>

**Calls** <code>new Map(</code>, <code>[</code>, <code>problems.filter</code>, <code>button</code>

**Return expressions** <code>'&lt;div class="pattern-progress"&gt;' + button(pattern.name, "pattern", -i - 1) + '&lt;progress value="' + done + '" max="' + p…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(pattern, i) => {
            const problems = [
              ...new Map(
                [
                  ...pattern.problems,
                  ...(state.customLinks[pattern.name] || []),
                ].map((p) => [p.url, p]),
              ).values(),
            ];
            const done = problems.filter((p) => state.reviewed[p.url]).length;
            return (
              '<div class="pattern-progress">' +
              button(pattern.name, "pattern", -i - 1) +
              '<progress value="' +
              done +
              '" max="' +
              problems.length +
              '"></progress><span>' +
              done +
              " / " +
              problems.length +
              "</span></div>"
            );
          }
~~~
