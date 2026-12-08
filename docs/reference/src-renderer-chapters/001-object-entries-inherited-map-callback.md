# Object.entries(inherited).map callback

[Module](README.md) · [Source at line 21](../../../src/renderer/chapters.js#L21)

Callback supplied to Object.entries(inherited).map.

**Inputs** <code>[name, units]</code>

**Calls** <code>add</code>, <code>arrays.problems.filter</code>, <code>unit.problems.filter</code>, <code>Object.entries</code>, <code>Object.assign</code>, <code>groups.keys</code>, <code>[...groups.values()].flatMap</code>, <code>groups.values</code>, <code>units.flatMap</code>

**Assignments** <code>lessons[label]</code>

**Return expressions** <code>{ name, concepts: [...groups.keys()], problems: [...groups.values()].flatMap((v) =&gt; [...v.values()]), lessons, points: …</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
([name, units]) => {
  const groups = new Map(),
    lessons = {};
  function add(label, problems) {
    const bucket = groups.get(label) || new Map();
    for (const p of problems)
      if (new URL(p.url).hostname === "leetcode.com")
        bucket.set(p.url, { ...p, concept: label });
    if (bucket.size) groups.set(label, bucket);
  }
  if (name === "Arrays")
    for (const label of arrays.concepts)
      add(
        label,
        arrays.problems.filter((p) => p.concept === label),
      );
  for (const i of units) {
    const unit = patterns[i];
    for (const label of unit.concepts) {
      add(
        label,
        unit.problems.filter((p) => p.concept === label),
      );
      if (unit.lessons?.[label]) lessons[label] = unit.lessons[label];
    }
  }
  for (const [label, problems] of Object.entries(supplemental[name] || {}))
    add(label, problems);
  Object.assign(lessons, addedNotes[name] || {});
  return {
    name,
    concepts: [...groups.keys()],
    problems: [...groups.values()].flatMap((v) => [...v.values()]),
    lessons,
    points: units.flatMap((i) => patterns[i].points),
    questions: units.flatMap((i) => patterns[i].questions),
  };
}
~~~
