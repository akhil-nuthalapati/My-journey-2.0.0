# document.addEventListener(submit) callback

[Module](README.md) · [Source at line 898](../../../src/renderer/app.js#L898)

Callback supplied to document.addEventListener for submit.

**Inputs** <code>e</code>

**Calls** <code>e.preventDefault</code>, <code>$</code>, <code>api.lookup</code>, <code>values.get</code>, <code>rows.map((r) =&gt; button(r.name, "platform-result", r.url)).join</code>, <code>rows.map</code>

**Assignments** <code>result.textContent</code>, <code>result.innerHTML</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async (e) => {
  if (e.target.id !== "lookup") return;
  e.preventDefault();
  const result = $("#lookup-results"),
    values = new FormData(e.target);
  result.textContent = "Searching…";
  try {
    const rows = await api.lookup(values.get("provider"), values.get("query"));
    result.innerHTML =
      rows.map((r) => button(r.name, "platform-result", r.url)).join(" ") ||
      "No matching results.";
  } catch (error) {
    result.textContent =
      "Lookup unavailable. Open the platform above or try again later. " +
      error.message;
  }
}
~~~
