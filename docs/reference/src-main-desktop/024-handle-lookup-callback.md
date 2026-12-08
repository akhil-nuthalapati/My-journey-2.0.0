# handle(lookup) callback

[Module](README.md) · [Source at line 171](../../../src/main/desktop.cjs#L171)

Convert a GitHub repository query or LeetCode problem slug into a list of display names and URLs.

**Inputs** <code>provider</code>, <code>input</code>

**Calls** <code>String(input).trim().slice</code>, <code>String(input).trim</code>, <code>String</code>, <code>AbortSignal.timeout</code>, <code>fetch</code>, <code>encodeURIComponent</code>, <code>Error</code>, <code>(await response.json()).items.map</code>, <code>response.json</code>, <code>/^([a-z0-9]+-)*[a-z0-9]+$/.test</code>, <code>JSON.stringify</code>

**Assignments** <code>response</code>

**Return expressions** <code>(await response.json()).items.map((r) =&gt; ({ name: r.full_name, url: r.html_url, }))</code>, <code>p ? [ { name: p.title + " · " + p.difficulty, url: "https://leetcode.com/problems/" + p.titleSlug + "/", }, ] : []</code>

**Explicit errors** <code>Error("GitHub returned HTTP " + response.status)</code>, <code>Error("Enter a LeetCode problem slug such as two-sum.")</code>, <code>Error("LeetCode returned HTTP " + response.status)</code>, <code>Error("LeetCode declined this request.")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async (provider, input) => {
  const q = String(input).trim().slice(0, 120),
    options = { signal: AbortSignal.timeout(15000) };
  let response;
  if (provider === "GitHub") {
    response = await fetch(
      "https://api.github.com/search/repositories?per_page=10&q=" +
        encodeURIComponent(q),
      {
        ...options,
        headers: {
          "User-Agent": "My-Journey-Desktop",
          Accept: "application/vnd.github+json",
        },
      },
    );
    if (!response.ok) throw Error("GitHub returned HTTP " + response.status);
    return (await response.json()).items.map((r) => ({
      name: r.full_name,
      url: r.html_url,
    }));
  }
  if (provider !== "LeetCode" || !/^([a-z0-9]+-)*[a-z0-9]+$/.test(q))
    throw Error("Enter a LeetCode problem slug such as two-sum.");
  response = await fetch("https://leetcode.com/graphql/", {
    ...options,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query:
        "query StudyProblem($slug:String!){question(titleSlug:$slug){title titleSlug difficulty}}",
      variables: { slug: q },
    }),
  });
  if (!response.ok) throw Error("LeetCode returned HTTP " + response.status);
  const json = await response.json();
  if (json.errors) throw Error("LeetCode declined this request.");
  const p = json.data?.question;
  return p
    ? [
        {
          name: p.title + " · " + p.difficulty,
          url: "https://leetcode.com/problems/" + p.titleSlug + "/",
        },
      ]
    : [];
}
~~~
