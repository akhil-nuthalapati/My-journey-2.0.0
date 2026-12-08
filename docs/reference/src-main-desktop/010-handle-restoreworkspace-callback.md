# handle(restoreWorkspace) callback

[Module](README.md) · [Source at line 74](../../../src/main/desktop.cjs#L74)

Write a timestamped recovery copy before replacing the persistent workspace snapshot.

**Inputs** <code>data</code>

**Calls** <code>db.prepare("SELECT data FROM workspace WHERE id=1").get</code>, <code>db.prepare</code>, <code>fs.writeFileSync</code>, <code>path.join</code>, <code>app.getPath</code>, <code>Date.now</code>, <code>db.prepare("INSERT OR REPLACE INTO workspace VALUES(1,?)").run</code>, <code>JSON.stringify</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
data=>{
  const old=db.prepare("SELECT data FROM workspace WHERE id=1").get()?.data;
  if(old)fs.writeFileSync(path.join(app.getPath("userData"),"before-restore-"+Date.now()+".json"),old,{flag:"wx"});
  db.prepare("INSERT OR REPLACE INTO workspace VALUES(1,?)").run(JSON.stringify(data));
}
~~~
