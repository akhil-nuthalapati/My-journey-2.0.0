# handle(load) callback

[Module](README.md) · [Source at line 50](../../../src/main/desktop.cjs#L50)

Read workspace row 1 and parse the snapshot. Preserve the original JSON before a version-1 migration.

**Inputs** No explicit parameters.

**Calls** <code>db.prepare("SELECT data FROM workspace WHERE id=1").get</code>, <code>db.prepare</code>, <code>JSON.parse</code>, <code>path.join</code>, <code>app.getPath</code>, <code>fs.writeFileSync</code>

**Return expressions** <code>null</code>, <code>data</code>

**Explicit errors** <code>error</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
  const raw = db.prepare("SELECT data FROM workspace WHERE id=1").get()?.data;
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (data.version === 1) {
    const backup = path.join(
      app.getPath("userData"),
      "workspace-before-1.1.json",
    );
    try {
      fs.writeFileSync(backup, raw, { flag: "wx" });
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
  }
  return data;
}
~~~
