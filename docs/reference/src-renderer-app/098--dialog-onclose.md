# $("dialog").onclose

[Module](README.md) · [Source at line 644](../../../src/renderer/app.js#L644)

Implements $("dialog").onclose.

**Inputs** No explicit parameters.

**Calls** <code>$</code>, <code>Object.fromEntries</code>, <code>Number</code>, <code>Object.assign</code>, <code>state.tasks.find</code>, <code>state.tasks.push</code>, <code>crypto.randomUUID</code>, <code>save</code>, <code>render</code>

**Assignments** <code>data.min</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
  if ($("dialog").returnValue !== "save") return;
  const f = $("form"),
    data = Object.fromEntries(new FormData(f));
  data.min = Number(data.min);
  if (editId)
    Object.assign(
      state.tasks.find((t) => t.id === editId),
      data,
    );
  else state.tasks.push({ ...data, id: crypto.randomUUID(), done: false });
  save();
  render();
}
~~~
