# roadmap

[Module](README.md) · [Source at line 214](../../../src/renderer/app.js#L214)

Calculate the selected month’s goal, study subjects and completed task count.

**Inputs** No explicit parameters.

**Calls** <code>dateKey</code>, <code>state.tasks.filter</code>, <code>scheduled.filter</code>, <code>panel</code>, <code>months</code>, <code>button</code>, <code>readings[month].map((name) =&gt; button(name, "subject", name)).join</code>, <code>readings[month].map</code>, <code>m[2]</code>

**Return expressions** <code>'&lt;p class="muted"&gt;Select a month to view its goal, subjects and study tasks.&lt;/p&gt;' + panel( '&lt;div class="row"&gt;' + months…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function roadmap() {
  const m = months[month];
  const start = dateKey(new Date(2026, 11 + month, 6)),
    end = dateKey(new Date(2026, 12 + month, 6));
  const scheduled = state.tasks.filter((t) => t.date >= start && t.date < end);
  const completed = scheduled.filter((t) => t.done).length;
  const readings = [
    ["SQL", "JDBC", "DBMS"],
    ["Java", "Spring Boot"],
    ["Docker", "DevOps and CI/CD", "Low-level design (LLD)"],
    ["High-level system design (HLD)", "Kubernetes"],
    ["Java", "SQL", "Spring Boot"],
    ["DBMS", "Spring Boot"],
    ["Docker", "DevOps and CI/CD"],
    ["Kubernetes"],
    ["AWS cloud architecture"],
    ["High-level system design (HLD)", "Observability and reliability"],
    ["Low-level design (LLD)", "DevOps and CI/CD"],
    ["Verbal ability", "Logical reasoning"],
  ];
  return (
    '<p class="muted">Select a month to view its goal, subjects and study tasks.</p>' +
    panel(
      '<div class="row">' +
        months
          .map((_, i) =>
            button("M" + (i + 1), "month", i, i === month ? "chosen" : ""),
          )
          .join("") +
        "</div><h2>" +
        m[0] +
        "</h2><p>" +
        m[1] +
        "</p><p>" +
        completed +
        " of " +
        scheduled.length +
        ' study tasks completed<progress aria-label="Month completion" value="' +
        completed +
        '" max="' +
        (scheduled.length || 1) +
        '"></progress>' +
        "</p>" +
        '<div class="row">' +
        button("DSA · " + dsa[month].name, "pattern", month) +
        readings[month].map((name) => button(name, "subject", name)).join("") +
        "</div><h3>Plan a study task</h3>" +
        m[2]
          .split("|")
          .map((t) => button(t + " +", "topic", t))
          .join(" "),
    )
  );
}
~~~
