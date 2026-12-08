# names .map callback

[Module](README.md) · [Source at line 114](../../../src/renderer/study.js#L114)

Callback supplied to names
      .map inside studyView.

**Inputs** <code>name</code>, <code>i</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>item.problems.filter</code>, <code>String(i + 1).padStart</code>, <code>String</code>, <code>button</code>

**Return expressions** <code>'&lt;div class="lesson-stop"&gt;&lt;small&gt;' + String(i + 1).padStart(2, "0") + "&lt;/small&gt;" + button(name, "lesson", name) + "&lt;sma…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(name, i) => {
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
      }
~~~
