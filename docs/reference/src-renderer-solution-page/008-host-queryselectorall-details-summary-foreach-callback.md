# host.querySelectorAll("details>summary").forEach callback

[Module](README.md) · [Source at line 72](../../../src/renderer/solution-page.js#L72)

Callback supplied to host.querySelectorAll("details>summary").forEach inside languageSelect.onchange.

**Inputs** <code>n</code>

**Enclosing function** <code>languageSelect.onchange</code>

**Calls** <code>opened.includes</code>

**Assignments** <code>n.parentElement.open</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
n=>{if(opened.includes(n.textContent))n.parentElement.open=true;}
~~~
