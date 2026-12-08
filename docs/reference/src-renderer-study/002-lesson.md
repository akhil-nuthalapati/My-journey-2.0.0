# lesson

[Module](README.md) · [Source at line 19](../../../src/renderer/study.js#L19)

Produces <code>null</code>.

**Inputs** <code>date</code>

**Calls** <code>monthOf</code>, <code>Date.UTC</code>, <code>Math.round</code>, <code>Date.parse</code>, <code>Math.floor</code>

**Return expressions** <code>null</code>, <code>{ title: pattern.name + " · " + pattern.concepts[offset % count], pattern: month, }</code>, <code>{ title: ((offset - 5) % 2 ? "Retry · " : "Solve · ") + problem.title, pattern: month, url: problem.url, }</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function lesson(date) {
  const month = monthOf(date),
    pattern = patterns[month];
  if (!pattern) return null;
  const start = Date.UTC(2026, 11 + month, 6);
  const offset = Math.round(
    (Date.parse(date + "T00:00:00Z") - start) / 86400000,
  );
  const count = pattern.concepts.length;
  if (offset < 5)
    return {
      title: pattern.name + " · " + pattern.concepts[offset % count],
      pattern: month,
    };
  const index = Math.floor((offset - 5) / 2) % pattern.problems.length;
  const problem = pattern.problems[index];
  return {
    title: ((offset - 5) % 2 ? "Retry · " : "Solve · ") + problem.title,
    pattern: month,
    url: problem.url,
  };
}
~~~
