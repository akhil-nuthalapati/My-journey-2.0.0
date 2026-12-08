# html .replace(/<\/(p&#124;li&#124;div&#124;pre)>&#124;<br\s*\/?>/gi, "\n") .replace(/<[^>]+>/g, "") .replace(/&([a-z]+&#124;#\d+);/gi) callback

[Module](README.md) · [Source at line 29](../../../src/main/solutions.cjs#L29)

Callback supplied to html
    .replace(/<\/(p|li|div|pre)>|<br\s*\/?>/gi, "\n")
    .rep… for /&([a-z]+|#\d+);/gi inside description.

**Inputs** <code>m</code>, <code>c</code>

**Enclosing function** <code>description</code>

**Calls** <code>/^#\d+$/.test</code>, <code>Number</code>, <code>c.slice</code>, <code>String.fromCharCode</code>

**Return expressions** <code>({ lt: "&lt;", gt: "&gt;", amp: "&amp;", quot: '"', nbsp: " ", apos: "'" })[c] &amp;#124;&amp;#124; (/^#\d+$/.test(c) &amp;&amp; Number(c.slice(1…</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(m, c) =>
        ({ lt: "<", gt: ">", amp: "&", quot: '"', nbsp: " ", apos: "'" })[c] ||
        (/^#\d+$/.test(c) && Number(c.slice(1)) < 65536
          ? String.fromCharCode(Number(c.slice(1)))
          : m)
~~~
