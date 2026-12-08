# progress

[Module](README.md) · [Source at line 268](../../../src/renderer/app.js#L268)

Aggregate recent completed minutes and per-chapter solve counts for the progress screen.

**Inputs** No explicit parameters.

**Calls** <code>Array.from</code>, <code>Math.max</code>, <code>days.map</code>, <code>panel</code>, <code>chapters</code>, <code>days</code>, <code>[...new Set(state.tasks.map((t) =&gt; t.track))]</code>, <code>state.tasks.map</code>

**Return expressions** <code>panel( "&lt;h2&gt;Solved problems by chapter&lt;/h2&gt;" + chapters .map((pattern, i) =&gt; { const problems = [ ...new Map( [ ...patt…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function progress() {
  const days = Array.from({ length: 7 }, (_, i) => shift(day, i - 6));
  const minutes = (d) =>
    state.tasks
      .filter((t) => t.done && t.date === d)
      .reduce((n, t) => n + t.min, 0);
  const max = Math.max(1, ...days.map(minutes));
  return (
    panel(
      "<h2>Solved problems by chapter</h2>" +
        chapters
          .map((pattern, i) => {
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
          })
          .join(""),
    ) +
    panel(
      '<h2>Completed workload</h2><p>Estimated minutes for completed tasks, by scheduled day</p><div class="chart">' +
        days
          .map(
            (d) =>
              '<div class="bar">' +
              minutes(d) +
              '<i style="height:' +
              Math.max(2, (minutes(d) * 90) / max) +
              'px"></i>' +
              d.slice(5) +
              "</div>",
          )
          .join("") +
        "</div>",
    ) +
    panel(
      "<h2>Subject progress</h2>" +
        [...new Set(state.tasks.map((t) => t.track))]
          .map((s) => {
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
          })
          .join(""),
    )
  );
}
~~~
