# rows

[Module](README.md) · [Source at line 174](../../../src/renderer/app.js#L174)

Render tracked tasks with completion, start, reschedule and delete controls.

**Inputs** <code>tasks</code>

**Calls** <code>tasks</code>

**Return expressions** <code>tasks .map( (t) =&gt; '&lt;div class="task ' + (t.done ? "done" : "") + '"&gt;&lt;input type="checkbox" aria-label="Complete ' + es…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function rows(tasks) {
  return (
    tasks
      .map(
        (t) =>
          '<div class="task ' +
          (t.done ? "done" : "") +
          '"><input type="checkbox" aria-label="Complete ' +
          escape(t.title) +
          '" data-act="complete" data-arg="' +
          escape(t.id) +
          '" ' +
          (t.done ? "checked" : "") +
          "><div><strong>" +
          escape(t.title) +
          "</strong><small>" +
          escape(t.track) +
          " · " +
          t.min +
          " min · " +
          fmt(t.date) +
          "</small></div>" +
          button("Start","start-task",t.id) +
          button("Reschedule", "edit", t.id) +
          button("Delete", "delete", t.id) +
          "</div>",
      )
      .join("") || '<p class="muted">No tasks scheduled.</p>'
  );
}
~~~
