import difficultyMap from "../data/difficulty-map.json";
import { studyUnit, chapters } from "./chapters.js";
import { patterns } from "./dsa-library.js";
import { subjects } from "./subject-library.js";
import { systems } from "./systems-library.js";
import { arrays, oop, tracks, themes } from "./tracks.js";
export const library = [...subjects, ...systems, oop];
export { patterns };

function monthOf(date) {
  const d = new Date(date + "T12:00:00");
  return (
    (d.getFullYear() - 2026) * 12 +
    d.getMonth() -
    11 -
    (d.getDate() < 6 ? 1 : 0)
  );
}
export function lesson(date) {
  const month = monthOf(date),
    pattern = patterns[month];
  if (!pattern) return null;
  const start = Date.UTC(2026, 11 + month, 6);
  const offset = Math.round(
    (Date.parse(date + "T00:00:00Z") - start) / 86400000,
  );
  const count = pattern.concepts.length;
  if (offset < 5)
    return {
      title: pattern.name + " · " + pattern.concepts[offset % count],
      pattern: month,
    };
  const index = Math.floor((offset - 5) / 2) % pattern.problems.length;
  const problem = pattern.problems[index];
  return {
    title: ((offset - 5) % 2 ? "Retry · " : "Solve · ") + problem.title,
    pattern: month,
    url: problem.url,
  };
}
export function upgrade(state, baseline) {
  if (state.version === 1) {
    // v1 had random IDs and no origin tag. Match the original seed, including
    // its relative position, to avoid rewriting user-created or rescheduled tasks.
    const seedByDate = new Map(
      baseline.tasks.filter((t) => t.track === "DSA").map((t) => [t.date, t]),
    );
    for (const [i, t] of state.tasks.entries()) {
      const old = seedByDate.get(t.date);
      if (
        !old ||
        t.done ||
        t.track !== "DSA" ||
        t.title !== old.title ||
        t.min !== old.min ||
        state.tasks[i + 1]?.date !== t.date
      )
        continue;
      Object.assign(t, lesson(t.date));
    }
    state.version = 2;
  }
  state.preferences ??= { focus: 25, motion: true, engine: "DuckDuckGo" };
  state.reviewed ??= {};
  state.customLinks ??= {};
  return state;
}
export function studyView({ group, selected, concept, state, button, escape }) {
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
