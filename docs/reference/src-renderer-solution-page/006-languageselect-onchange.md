# languageSelect.onchange

[Module](README.md) · [Source at line 68](../../../src/renderer/solution-page.js#L68)

Implements languageSelect.onchange in showSolution.

**Inputs** No explicit parameters.

**Enclosing function** <code>showSolution</code>

**Calls** <code>[...host.querySelectorAll("details[open]&gt;summary")].map</code>, <code>host.querySelectorAll</code>, <code>context.save</code>, <code>showSolution</code>, <code>host.querySelectorAll("details&gt;summary").forEach</code>

**Assignments** <code>state.preferences.solutionLanguage</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
async()=>{
    const opened=[...host.querySelectorAll("details[open]>summary")].map(n=>n.textContent);
    state.preferences.solutionLanguage=languageSelect.value;context.save();
    await showSolution(host,url,title,context);
    host.querySelectorAll("details>summary").forEach(n=>{if(opened.includes(n.textContent))n.parentElement.open=true;});
  }
~~~
