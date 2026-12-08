# upgrade

[Module](README.md) · [Source at line 41](../../../src/renderer/study.js#L41)

Migrate eligible legacy tasks and initialize missing workspace collections.

**Inputs** <code>state</code>, <code>baseline</code>

**Calls** <code>baseline.tasks.filter((t) =&gt; t.track === "DSA").map</code>, <code>baseline.tasks.filter</code>, <code>state.tasks.entries</code>, <code>seedByDate.get</code>, <code>Object.assign</code>, <code>lesson</code>

**Assignments** <code>state.version</code>, <code>state.preferences</code>, <code>state.reviewed</code>, <code>state.customLinks</code>

**Return expressions** <code>state</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function upgrade(state, baseline) {
  if (state.version === 1) {
    // v1 had random IDs and no origin tag. Match the original seed, including
    // its relative position, to avoid rewriting user-created or rescheduled tasks.
    const seedByDate = new Map(
      baseline.tasks.filter((t) => t.track === "DSA").map((t) => [t.date, t]),
    );
    for (const [i, t] of state.tasks.entries()) {
      const old = seedByDate.get(t.date);
      if (
        !old ||
        t.done ||
        t.track !== "DSA" ||
        t.title !== old.title ||
        t.min !== old.min ||
        state.tasks[i + 1]?.date !== t.date
      )
        continue;
      Object.assign(t, lesson(t.date));
    }
    state.version = 2;
  }
  state.preferences ??= { focus: 25, motion: true, engine: "DuckDuckGo" };
  state.reviewed ??= {};
  state.customLinks ??= {};
  return state;
}
~~~
