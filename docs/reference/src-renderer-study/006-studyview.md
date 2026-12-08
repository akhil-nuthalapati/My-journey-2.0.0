# studyView

[Module](README.md) · [Source at line 68](../../../src/renderer/study.js#L68)

Produces <code>'&lt;section class="study-track" style="--accent:' + accent + ";--surface:" + surface + ";--pose:" + pose + '"&gt;&lt;div class=…</code>.

**Inputs** <code>{ group, selected, concept, state, button, escape }</code>

**Calls** <code>studyUnit</code>, <code>item.concepts.map</code>, <code>names.indexOf</code>, <code>names</code>, <code>meter</code>, <code>list</code>, <code>check</code>, <code>custom.map(problem).join</code>, <code>custom.map</code>, <code>button</code>, <code>item.sources.map((s) =&gt; button(s.title, "link", s.url)).join</code>, <code>item.sources.map</code> (additional operations appear in the source below).

**Assignments** <code>content</code>

**Return expressions** <code>'&lt;section class="study-track" style="--accent:' + accent + ";--surface:" + surface + ";--pose:" + pose + '"&gt;&lt;div class=…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function studyView({ group, selected, concept, state, button, escape }) {
  const isDSA = group === "DSA practice";
  const item = isDSA ? studyUnit(selected) : library[selected];
  const names = isDSA ? item.concepts : item.concepts.map((c) => c.name);
  const [accent, surface, mark, pose] = themes[isDSA ? "DSA" : item.name];
  const list = (values) =>
    "<ul>" + values.map((v) => "<li>" + escape(v) + "</li>").join("") + "</ul>";
  const check = (key, label) =>
    '<label class="check"><input type="checkbox" data-act="review" data-arg="' +
    escape(key) +
    '" ' +
    (state.reviewed[key] ? "checked" : "") +
    ">" +
    escape(label) +
    "</label>";
  const unique = (problems) => [
    ...new Map(problems.map((p) => [p.url, p])).values(),
  ];
  const meter = (problems) => {
    const total = unique(problems),
      done = total.filter((p) => state.reviewed[p.url]).length;
    return (
      '<div class="solve-progress" aria-live="polite"><progress aria-label="Solved problems" max="' +
      (total.length || 1) +
      '" value="' +
      done +
      '"></progress><strong>' +
      done +
      " / " +
      total.length +
      " solved</strong></div>"
    );
  };
  const problem = (p) =>
    '<div class="problem">' +
    check(p.url, p.title) +
    '<span class="difficulty">' +
    escape(difficultyMap[p.url] || p.difficulty || "Unrated") +
    "</span>" +
    button("Practice","open-problem",JSON.stringify([p.url,p.title])) + button(new URL(p.url).hostname.replace("www.", "") + " ↗", "link", p.url) +
    "</div>";
  const custom = state.customLinks[item.name] || [];
  const index = names.indexOf(concept);
  let content;
  if (index < 0) {
    const units = names
      .map((name, i) => {
        const count = isDSA
          ? item.problems.filter((p) => p.concept === name).length
          : item.concepts[i].questions.length;
        return (
          '<div class="lesson-stop"><small>' +
          String(i + 1).padStart(2, "0") +
          "</small>" +
          button(name, "lesson", name) +
          "<small>" +
          (isDSA
            ? item.problems.filter(
                (p) => p.concept === name && state.reviewed[p.url],
              ).length +
              " / " +
              count +
              " solved"
            : count + " questions") +
          "</small></div>"
        );
      })
      .join("");
    content =
      (isDSA ? meter([...item.problems, ...custom]) : "") +
      "<h3>Concept track</h3>" +
      units;
    if (isDSA)
      content +=
        (item.points.length
          ? "<details><summary>Pattern notes and completion questions</summary>" +
            list(item.points) +
            list(item.questions) +
            check(item.name, "Pattern review complete") +
            "</details>"
          : "") +
        "<h3>Course problems</h3>" +
        custom.map(problem).join("") +
        button("Attach course problem", "attach", item.name);
    else
      content +=
        "<h3>References</h3>" +
        item.sources.map((s) => button(s.title, "link", s.url)).join(" ");
  } else {
    const lesson = isDSA ? item.lessons?.[concept] : item.concepts[index];
    content =
      button("← Concept track", "lesson", "") +
      '<p class="muted">Concept ' +
      (index + 1) +
      " of " +
      names.length +
      "</p><h2>" +
      escape(concept) +
      "</h2>";
    if (lesson){
      const points=lesson.points||[];
      const example=points.find(p=>/^worked example|^example/i.test(p));
      const pitfall=points.find(p=>p!==example&&/avoid|mistake|incorrect|fails? |pitfall|can multiply|never |leak|beware|double.count/i.test(p));
      const notes=points.filter(p=>p!==example&&p!==pitfall);
      content+="<h3>When to use it</h3>"+list(notes);
      if(example)content+="<h3>Worked example</h3><p>"+escape(example.replace(/^worked example\s*[—:–-]?\s*/i,""))+"</p>";
      if(pitfall)content+="<h3>Common mistake</h3><p>"+escape(pitfall)+"</p>";
      content+="<h3>Completion questions</h3>"+list(lesson.questions);
    }
    if (isDSA) {
      const exercises = item.problems.filter((p) => p.concept === concept);
      content +=
        "<h3>Practice problems</h3>" +
        meter(exercises) +
        exercises.map(problem).join("");
    }
    content +=
      check(item.name + "/" + concept, "Concept review complete") +
      '<div class="row lesson-nav">' +
      (index ? button("← Previous", "lesson", names[index - 1]) : "") +
      (index + 1 < names.length
        ? button("Next concept →", "lesson", names[index + 1])
        : "") +
      "</div>";
  }
  return (
    '<section class="study-track" style="--accent:' +
    accent +
    ";--surface:" +
    surface +
    ";--pose:" +
    pose +
    '"><div class="track-head"><span class="track-mark">' +
    mark +
    "</span><div><small>" +
    escape(group) +
    "</small><h2>" +
    escape(item.name) +
    '</h2></div></div><div class="lesson-layout">'+(concept?'<details class="chapter-outline" open><summary>Chapter outline</summary>':'')+(concept?names.map((n,i)=>button((i+1)+". "+n,"lesson",n,n===concept?"active":"")).join("")+'</details>':"")+'<div class="panel reading-page"><small>'+escape([group,item.name,concept].filter(Boolean).join(" › "))+'</small>' +
    content +
    "</div></div></section>"
  );
}
~~~
