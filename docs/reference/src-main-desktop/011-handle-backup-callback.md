# handle(backup) callback

[Module](README.md) · [Source at line 79](../../../src/main/desktop.cjs#L79)

Ask for an export destination and write the workspace JSON if the learner selected a path.

**Inputs** No explicit parameters.

**Calls** <code>dialog.showSaveDialog</code>, <code>fs.writeFileSync</code>, <code>db.prepare("SELECT data FROM workspace WHERE id=1").get</code>, <code>db.prepare</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async () => {
  const { filePath } = await dialog.showSaveDialog(win, {
    defaultPath: "my-journey-backup.json",
  });
  if (filePath)
    fs.writeFileSync(
      filePath,
      db.prepare("SELECT data FROM workspace WHERE id=1").get().data,
    );
}
~~~
