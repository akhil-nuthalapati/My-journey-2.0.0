# problem

[Module](README.md) · [Source at line 101](../../../src/renderer/study.js#L101)

Produces <code>'&lt;div class="problem"&gt;' + check(p.url, p.title) + '&lt;span class="difficulty"&gt;' + escape(difficultyMap[p.url] &amp;#124;&amp;#124…</code> inside studyView.

**Inputs** <code>p</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>check</code>, <code>escape</code>, <code>button</code>, <code>JSON.stringify</code>, <code>new URL(p.url).hostname.replace</code>

**Return expressions** <code>'&lt;div class="problem"&gt;' + check(p.url, p.title) + '&lt;span class="difficulty"&gt;' + escape(difficultyMap[p.url] &amp;#124;&amp;#124…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(p) =>
    '<div class="problem">' +
    check(p.url, p.title) +
    '<span class="difficulty">' +
    escape(difficultyMap[p.url] || p.difficulty || "Unrated") +
    "</span>" +
    button("Practice","open-problem",JSON.stringify([p.url,p.title])) + button(new URL(p.url).hostname.replace("www.", "") + " ↗", "link", p.url) +
    "</div>"
~~~
