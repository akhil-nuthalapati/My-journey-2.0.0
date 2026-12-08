# document.onclick

[Module](README.md) · [Source at line 689](../../../src/renderer/app.js#L689)

Implements document.onclick.

**Inputs** <code>e</code>

**Calls** <code>e.target.closest</code>, <code>state.tasks.find</code>, <code>showTool</code>, <code>nav</code>, <code>tutor.open</code>, <code>$</code>, <code>sceneSignal</code>, <code>problemRoute</code>, <code>JSON.parse</code>, <code>startTask</code>, <code>save</code>, <code>render</code> (additional operations appear in the source below).

**Assignments** <code>$("#search").value</code>, <code>t.done</code>, <code>t.date</code>, <code>drillRecord().reveal</code>, <code>state.practice.item</code>, <code>platformName</code>, <code>platformURL</code>, <code>group</code>, <code>selected</code>, <code>state.reviewed[v]</code>, <code>meter.querySelector("progress").value</code>, <code>meter.querySelector("strong").textContent</code> (additional operations appear in the source below).

**Return expressions** <code>nav("Study tools")</code>, <code>tutor.open()</code>, <code>nav(v)</code>, <code>nav(problemRoute(...JSON.parse(v)))</code>, <code>startTask(t)</code>, <code>render()</code>, <code>nav("solution/"+v)</code>, <code>nav(studyRoute(group, selected, v))</code>, <code>exitViewer()</code>, <code>nav("Platform viewer")</code>, <code>nav("Study Library")</code>, <code>editor(t)</code> (additional operations appear in the source below).

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const a = b.dataset.act,
    v = b.dataset.arg,
    t = state.tasks.find((t) => t.id === v);
  try {
    switch (a) {
      case "tool":showTool(v);return nav("Study tools");
      case "tutor":return tutor.open();
      case "nav":
        $("#search").value = "";
        return nav(v);
      case "complete":
        t.done = b.type==="checkbox"?b.checked:!t.done;
        if (t.done) sceneSignal();
        break;
      case "open-problem":return nav(problemRoute(...JSON.parse(v)));
      case "start-task":return startTask(t);
      case "move-today":t.date=today;await save();return render();
      case "solution":return nav("solution/"+v);
      case "reveal":drillRecord().reveal=true;await save();return render();
      case "drill-item":state.practice.item=Number(v);await save();return render();
      case "lesson":
        return nav(studyRoute(group, selected, v));
      case "exit-viewer":
        return exitViewer();
      case "platform":
        platformName = v;
        platformURL = platforms[v];
        return nav("Platform viewer");
      case "platform-result":
        platformURL = v;
        platformName = new URL(v).hostname;
        return nav("Platform viewer");
      case "pattern":
        group = "DSA practice";
        selected = Number(v);
        return nav("Study Library");
      case "subject":
        group = Object.keys(tracks).find((k) => tracks[k].includes(v));
        selected = library.findIndex((s) => s.name === v);
        return nav("Study Library");
      case "group":
        group = v;
        selected =
          v === "DSA practice"
            ? -1
            : library.findIndex((s) => s.name === tracks[v][0]);
        return render();
      case "nc-done": state.reviewed[v]=b.checked; await save(); return render();
      case "review":
        state.reviewed[v] = b.checked;
        if (b.closest(".problem")) {
          const meter = $(".solve-progress");
          const done = $("article").querySelectorAll(
            ".problem input:checked",
          ).length;
          if (meter && concept) {
            meter.querySelector("progress").value = done;
            meter.querySelector("strong").textContent =
              done + " / " + meter.querySelector("progress").max + " solved";
          } else render();
        }
        if (b.checked) sceneSignal();
        await save();
        return;
      case "attach":
        $("#course").reset();
        $("#course-dialog").showModal();
        return;
      case "edit":
        return editor(t);
      case "add":
        return editor();
      case "topic":
        return editor({
          title: v,
          date: day,
          track: months[month][0],
          min: 45,
        });
      case "delete":
        if (confirm("Delete this study task?"))
          state.tasks = state.tasks.filter((x) => x !== t);
        break;
      case "month":
        month = Number(v);
        return render();
      case "day":
        day = v;
        return render();
      case "week":
        day = shift(day, Number(v));
        return render();
      case "timer":
        state.end = state.end
          ? 0
          : Date.now() + state.preferences.focus * 60000;
        break;
      case "go":
        if ($("#url").value.trim()) await browse($("#url").value.trim());
        return;
      case "library":
        webURL = "";
        return render();
      case "link":
        if (
          group === "DSA practice" &&
          stack[pos].startsWith("study/") &&
          new URL(v).hostname === "leetcode.com"
        ) {
          platformURL = v;
          platformName = "LeetCode";
          return nav("Platform viewer");
        }
        await browse(v);
        return;
      case "bookmark":
        if (webURL && !state.bookmarks.some((x) => x[1] === webURL)) {
          state.bookmarks.push([new URL(webURL).hostname, webURL]);
          await save();
        }
        return;
      case "webBack":
      case "webForward":
      case "webReload":
        return api.browserAction(a.slice(3).toLowerCase());
      case "backup":
        return api.backup();
    }
    await save();
    render();
  } catch (err) {
    alert(err.message);
  }
}
~~~
