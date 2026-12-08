# set.methods .map callback

[Module](README.md) · [Source at line 20](../../../src/renderer/solution-page.js#L20)

Callback supplied to set.methods
      .map inside methods.

**Inputs** <code>m</code>

**Enclosing function** <code>methods</code>

**Calls** <code>escape</code>, <code>languageBlock</code>

**Return expressions** <code>"&lt;details&gt;&lt;summary&gt;" + escape(m.name) + '&lt;/summary&gt;&lt;p class="reason"&gt;' + escape(m.explanation) + "&lt;/p&gt;" + languageBlock…</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(m) =>
          "<details><summary>" +
          escape(m.name) +
          '</summary><p class="reason">' +
          escape(m.explanation) +
          "</p>" +
          languageBlock(m,set) +
          "</details>"
~~~
