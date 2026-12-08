# api.generateSolution(url.href,form.get("name"),form.get("statement")&#124;&#124;"",state.preferences.ollamaModel).then(()=>{if(stack[pos]==="solution/"+JSON.stringify([url.href,form.get("name")]))render()}).catch callback

[Module](README.md) · [Source at line 927](../../../src/renderer/app.js#L927)

Callback supplied to api.generateSolution(url.href,form.get("name"),form.get("statement")|… inside $("#course").onsubmit.

**Inputs** <code>e</code>

**Enclosing function** <code>$("#course").onsubmit</code>

**Calls** <code>$</code>

**Assignments** <code>msg.textContent</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
e=>{const msg=$("#generation-status");if(msg)msg.textContent=e.message}
~~~
