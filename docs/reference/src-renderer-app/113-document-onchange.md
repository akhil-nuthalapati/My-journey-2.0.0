# document.onchange

[Module](README.md) · [Source at line 851](../../../src/renderer/app.js#L851)

Implements document.onchange.

**Inputs** <code>e</code>

**Calls** <code>selectLevel</code>, <code>selectStatus</code>, <code>selectCategory</code>, <code>render</code>, <code>["drill","blind","outcome"].includes</code>, <code>Number</code>, <code>drillRecord</code>, <code>save</code>, <code>$</code>, <code>nav</code>, <code>["sceneDensity","readingPreset","themeMode", "defaultTheme", "scenes", "am…</code>, <code>["focus", "motion", "preferredEngine"].includes</code>

**Assignments** <code>state.practice.item</code>, <code>state.practice.interview</code>, <code>drillRecord().outcome</code>, <code>$("#search").value</code>, <code>selected</code>, <code>state.preferences[e.target.id]</code>, <code>state.preferences.focus</code>, <code>state.preferences.motion</code>, <code>state.preferences.engine</code>, <code>day</code>

**Return expressions** <code>selectLevel(e.target.value)</code>, <code>selectStatus(e.target.value)</code>, <code>render()</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e) => {
 if(e.target.id==="nc-level")return selectLevel(e.target.value);
 if(e.target.id==="nc-status")return selectStatus(e.target.value);
 if(e.target.id==="nc-category"){selectCategory(e.target.value);return render();}
 if(["drill","blind","outcome"].includes(e.target.id)){if(e.target.id==="drill")state.practice.item=Number(e.target.value);if(e.target.id==="blind")state.practice.interview=e.target.checked;if(e.target.id==="outcome")drillRecord().outcome=e.target.value;save();render();return;}
  if (e.target.id === "subject-picker" && e.target.value) {
    $("#search").value = "";
    nav(e.target.value);
    return;
  }
  if (e.target.id === "study-select") {
    selected = Number(e.target.value);
    render();
  }
  if (
    ["sceneDensity","readingPreset","themeMode", "defaultTheme", "scenes", "ambientLoop", "reactive", "sceneSize"].includes(
      e.target.id,
    )
  ) {
    state.preferences[e.target.id] =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    save();
    render();
    return;
  }
  if (e.target.id === "focus") state.preferences.focus = Number(e.target.value);
  if (e.target.id === "motion") state.preferences.motion = e.target.checked;
  if (e.target.id === "preferredEngine")
    state.preferences.engine = e.target.value;
  if (["focus", "motion", "preferredEngine"].includes(e.target.id)) {
    save();
    render();
  }
  if (e.target.id === "date" && e.target.value) {
    day = e.target.value;
    render();
  }
}
~~~
