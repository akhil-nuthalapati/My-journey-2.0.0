# tasks .map callback

[Module](README.md) · [Source at line 178](../../../src/renderer/app.js#L178)

Callback supplied to tasks
      .map inside rows.

**Inputs** <code>t</code>

**Enclosing function** <code>rows</code>

**Calls** <code>escape</code>, <code>fmt</code>, <code>button</code>

**Return expressions** <code>'&lt;div class="task ' + (t.done ? "done" : "") + '"&gt;&lt;input type="checkbox" aria-label="Complete ' + escape(t.title) + '" …</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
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
          "</div>"
~~~
