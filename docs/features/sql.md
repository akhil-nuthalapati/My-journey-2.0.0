# SQL playground

Select SQLite, choose an exercise and run SQL or check the result. The four exercises cover an outer join, grouping, ranking and rollback.

## Implementation

A worker starts a seeded database per run. It executes statements in order and posts column names, row arrays and counts. The checker compares the final result to the selected fixture. A five-second watchdog stops runaway queries.

[playground.js](../../src/renderer/playground.js) · [sql-worker.js](../../src/renderer/sql-worker.js)

## Desktop output

![sql view in My Journey](../images/sql.png)

[Function reference](../reference/README.md) · [All features](README.md)
