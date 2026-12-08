# handle(save) callback

[Module](README.md) · [Source at line 69](../../../src/main/desktop.cjs#L69)

Serialize the supplied workspace and upsert row 1 with a bound SQL parameter. Return the SQLite change count.

**Inputs** <code>data</code>

**Calls** <code>db</code>, <code>JSON.stringify</code>

**Return expressions** <code>db .prepare("INSERT OR REPLACE INTO workspace VALUES(1,?)") .run(JSON.stringify(data)).changes</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(data) =>
    db
      .prepare("INSERT OR REPLACE INTO workspace VALUES(1,?)")
      .run(JSON.stringify(data)).changes
~~~
