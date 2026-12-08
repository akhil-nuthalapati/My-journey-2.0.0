# methods

[Module](README.md) · [Source at line 17](../../../src/renderer/solution-page.js#L17)

Produces <code>set.methods .map( (m) =&gt; "&lt;details&gt;&lt;summary&gt;" + escape(m.name) + '&lt;/summary&gt;&lt;p class="reason"&gt;' + escape(m.explanation)…</code> inside showSolution.

**Inputs** <code>set</code>, <code>credit</code>

**Enclosing function** <code>showSolution</code>

**Calls** <code>set.methods</code>

**Return expressions** <code>set.methods .map( (m) =&gt; "&lt;details&gt;&lt;summary&gt;" + escape(m.name) + '&lt;/summary&gt;&lt;p class="reason"&gt;' + escape(m.explanation)…</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(set, credit) =>
    set.methods
      .map(
        (m) =>
          "<details><summary>" +
          escape(m.name) +
          '</summary><p class="reason">' +
          escape(m.explanation) +
          "</p>" +
          languageBlock(m,set) +
          "</details>",
      )
      .join("") + credit
~~~
