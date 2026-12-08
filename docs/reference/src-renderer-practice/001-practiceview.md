# practiceView

[Module](README.md) · [Source at line 73](../../../src/renderer/practice.js#L73)

Produces <code>'&lt;div class="row"&gt;&lt;select id="drill" aria-label="Practice exercise"&gt;' + exercises .map( (x, n) =&gt; '&lt;option value="' + n…</code>.

**Inputs** <code>state</code>, <code>button</code>, <code>escape</code>

**Calls** <code>exercises</code>, <code>escape</code>, <code>button</code>, <code>["Unattempted", "Needs retry", "With a hint", "Independent"]</code>, <code>Object.entries(p.records)</code>, <code>Object.entries</code>

**Return expressions** <code>'&lt;div class="row"&gt;&lt;select id="drill" aria-label="Practice exercise"&gt;' + exercises .map( (x, n) =&gt; '&lt;option value="' + n…</code>

[See this feature in the running application](../../images/drills.png)

## Implementation

~~~javascript
function practiceView(state, button, escape) {
  const p = state.practice,
    i = p.item || 0,
    [type, title, question, answer, follow] = exercises[i];
  const r = p.records[title] || {};
  return (
    '<div class="row"><select id="drill" aria-label="Practice exercise">' +
    exercises
      .map(
        (x, n) =>
          '<option value="' +
          n +
          '" ' +
          (i === n ? "selected" : "") +
          ">" +
          escape(p.interview ? "Exercise " + (n + 1) : x[1]) +
          "</option>",
      )
      .join("") +
    '</select><label class="check"><input type="checkbox" id="blind" ' +
    (p.interview ? "checked" : "") +
    '>Interview mode · hide topic cues</label></div><section class="panel"><small>' +
    escape(p.interview ? "Interview exercise" : type) +
    "</small><h2>" +
    escape(p.interview ? "Your prompt" : title) +
    "</h2><p>" +
    escape(question) +
    '</p><label>Your attempt<textarea id="attempt">' +
    escape(r.attempt || "") +
    "</textarea></label>" +
    button("Reveal worked answer", "reveal") +
    (r.reveal
      ? "<h3>Answer and rubric</h3><p>" +
        escape(answer) +
        "</p><p>" +
        escape(follow) +
        "</p>"
      : "") +
    '<label>Reason to revisit<input id="mistake" value="' +
    escape(r.mistake || "") +
    '"></label><label>Outcome<select id="outcome">' +
    ["Unattempted", "Needs retry", "With a hint", "Independent"]
      .map(
        (v) =>
          "<option " +
          ((r.outcome || "Unattempted") === v ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    '</select></label></section><section class="panel"><h2>Mistake notebook</h2>' +
    Object.entries(p.records)
      .filter(([, v]) => v.mistake || v.outcome === "Needs retry")
      .map(
        ([t, v]) =>
          button(
            t,
            "drill-item",
            exercises.findIndex((x) => x[1] === t),
          ) +
          " " +
          escape(v.mistake || "Retry"),
      )
      .join("<br>") +
    "</section>"
  );
}
~~~
