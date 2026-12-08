# host.querySelector('[data-act="read-question"]').onclick

[Module](README.md) · [Source at line 75](../../../src/renderer/solution-page.js#L75)

Implements host.querySelector('[data-act="read-question"]').onclick in showSolution.

**Inputs** <code>e</code>

**Enclosing function** <code>showSolution</code>

**Calls** <code>e.stopPropagation</code>, <code>host.querySelector</code>, <code>api.statement</code>

**Assignments** <code>box.hidden</code>, <code>box.textContent</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async (e) => {
    e.stopPropagation();
    const box = host.querySelector("#statement");
    box.hidden = false;
    box.textContent = "Loading statement…";
    try {
      box.textContent =
        entry?.statement ||
        (await api.statement(url)) ||
        "Use Open original problem for the complete statement and diagrams.";
    } catch {
      box.textContent =
        "The provider is unavailable. Use Open original problem or the saved statement.";
    }
  }
~~~
