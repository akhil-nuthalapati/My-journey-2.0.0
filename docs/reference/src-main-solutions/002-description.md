# description

[Module](README.md) · [Source at line 10](../../../src/main/solutions.cjs#L10)

Fetch the recognized problem’s statement and convert the returned HTML into plain text.

**Inputs** <code>url</code>

**Calls** <code>slug</code>, <code>fetch</code>, <code>JSON.stringify</code>, <code>AbortSignal.timeout</code>, <code>response.json</code>, <code>html</code>

**Return expressions** <code>""</code>, <code>html .replace(/&lt;\/(p&amp;#124;li&amp;#124;div&amp;#124;pre)&gt;&amp;#124;&lt;br\s*\/?&gt;/gi, "\n") .replace(/&lt;[^&gt;]+&gt;/g, "") .replace( /&amp;([a-z]+…</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async function description(url) {
  const key = slug(url);
  if (!key) return "";
  const response = await fetch("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: "query Q($slug:String!){question(titleSlug:$slug){content}}",
      variables: { slug: key },
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) return "";
  const html = (await response.json()).data?.question?.content || "";
  return html
    .replace(/<\/(p|li|div|pre)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(
      /&([a-z]+|#\d+);/gi,
      (m, c) =>
        ({ lt: "<", gt: ">", amp: "&", quot: '"', nbsp: " ", apos: "'" })[c] ||
        (/^#\d+$/.test(c) && Number(c.slice(1)) < 65536
          ? String.fromCharCode(Number(c.slice(1)))
          : m),
    )
    .trim();
}
~~~
