# host.querySelector('[data-act="generate"]').onclick

[Module](README.md) · [Source at line 90](../../../src/renderer/solution-page.js#L90)

Implements host.querySelector('[data-act="generate"]').onclick in showSolution.

**Inputs** <code>e</code>

**Enclosing function** <code>showSolution</code>

**Calls** <code>e.stopPropagation</code>, <code>host.querySelector</code>, <code>api.generateSolution</code>, <code>showSolution</code>

**Assignments** <code>e.target.disabled</code>, <code>status.textContent</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async (e) => {
    e.stopPropagation();
    const status = host.querySelector("#generation-status");
    e.target.disabled = true;
    status.textContent = "Generating with local Ollama…";
    try {
      await api.generateSolution(
        url,
        title,
        host.querySelector("#solution-input").value,
        state.preferences.ollamaModel,
      );
      if (host.isConnected) await showSolution(host, url, title, context);
    } catch (err) {
      status.textContent = err.message;
      e.target.disabled = false;
    }
  }
~~~
