# meter

[Module](README.md) · [Source at line 86](../../../src/renderer/study.js#L86)

Produces <code>'&lt;div class="solve-progress" aria-live="polite"&gt;&lt;progress aria-label="Solved problems" max="' + (total.length &amp;#124;&amp;#1…</code> inside studyView.

**Inputs** <code>problems</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>unique</code>, <code>total.filter</code>

**Return expressions** <code>'&lt;div class="solve-progress" aria-live="polite"&gt;&lt;progress aria-label="Solved problems" max="' + (total.length &amp;#124;&amp;#1…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(problems) => {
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
  }
~~~
