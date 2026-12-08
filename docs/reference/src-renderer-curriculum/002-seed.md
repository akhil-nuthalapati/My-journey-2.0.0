# seed

[Module](README.md) · [Source at line 87](../../../src/renderer/curriculum.js#L87)

Create the initial year of daily DSA and subject tasks with stable per-task identifiers.

**Inputs** No explicit parameters.

**Calls** <code>"SQL diagnostic and schema design&#124;Tables and data types&#124;Keys and constrain…</code>, <code>d.setDate</code>, <code>d.getDate</code>, <code>dateKey</code>, <code>d.getFullYear</code>, <code>d.getMonth</code>, <code>d.getDay</code>, <code>add</code>, <code>Math.min</code>, <code>Math.floor</code>, <code>months[m][2].split</code>

**Assignments** <code>tasks[tasks.length - 1].title</code>

**Return expressions** <code>{ version: 1, tasks, notes: "", bookmarks: [] }</code>

[See this feature in the running application](../../images/roadmap.png)

## Implementation

~~~javascript
function seed() {
  const tasks = [],
    start = new Date(2026, 11, 6);
  const sql =
    "SQL diagnostic and schema design|Tables and data types|Keys and constraints|INSERT, UPDATE and DELETE|Filtering and sorting|NULL and CASE|Seed a realistic database|Inner and outer joins|GROUP BY and HAVING|Set operations|Subqueries and EXISTS|CTEs|Window functions|Build three reports|Normalization and views|Indexes|Read an EXPLAIN plan|Transactions and ACID|Isolation and locks|Java exceptions and resource cleanup|Connect Java to PostgreSQL|Parameter binding|ResultSet mapping|CRUD with generated keys|Batch updates|DataSource and pooling|Commit and rollback|Integration test a failed transaction|Timed SQL practice|Rebuild from a clean database|Present the project".split(
      "|",
    );
  for (let i = 0; i < 365; i++) {
    let d = new Date(start);
    d.setDate(d.getDate() + i);
    const date = dateKey(d),
      m =
        (d.getFullYear() - 2026) * 12 +
        d.getMonth() -
        11 -
        (d.getDate() < 6 ? 1 : 0);
    const day = d.getDay();
    const add = (title, track, min) =>
      tasks.push({
        id: crypto.randomUUID(),
        date,
        title,
        track,
        min,
        done: false,
      });
    add(
      patterns[
        Math.min(patterns.length - 1, Math.floor(i / 2)) % patterns.length
      ],
      "DSA",
      day === 0 ? 20 : 35,
    );
    if (i < 31)
      add(sql[i], "SQL + JDBC", day === 0 ? 30 : day === 6 ? 120 : 75);
    else {
      tasks[tasks.length - 1].title = patterns[i % patterns.length];
      const topics = months[m][2].split("|");
      add(
        topics[Math.floor((((d.getDate() + 25) % 31) * topics.length) / 31)],
        months[m][0],
        day === 0 ? 30 : 75,
      );
    }
  }
  return { version: 1, tasks, notes: "", bookmarks: [] };
}
~~~
