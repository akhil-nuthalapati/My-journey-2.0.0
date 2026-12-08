# browse

[Module](README.md) · [Source at line 658](../../../src/renderer/app.js#L658)

Coordinates <code>$</code>, <code>nav</code>, <code>/^https?:\/\//i.test</code>, <code>/^[\w.-]+\.[a-z]{2,}(\/&#124;$)/i.test</code>.

**Inputs** <code>url</code>

**Calls** <code>$</code>, <code>nav</code>, <code>/^https?:\/\//i.test</code>, <code>/^[\w.-]+\.[a-z]{2,}(\/&#124;$)/i.test</code>, <code>encodeURIComponent</code>, <code>api.browse</code>, <code>bounds</code>

**Assignments** <code>webURL</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async function browse(url) {
  if (!$("#web")) nav("Web Research");
  const target = /^https?:\/\//i.test(url)
    ? url
    : /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(url)
      ? "https://" + url
      : ($("#engine").value === "Bing"
          ? "https://www.bing.com/search?q="
          : "https://duckduckgo.com/?q=") + encodeURIComponent(url);
  await api.browse(target, bounds());
  webURL = target;
}
~~~
