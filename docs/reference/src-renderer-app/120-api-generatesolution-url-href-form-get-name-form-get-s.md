# api.generateSolution(url.href,form.get("name"),form.get("statement")&#124;&#124;"",state.preferences.ollamaModel).then callback

[Module](README.md) · [Source at line 927](../../../src/renderer/app.js#L927)

Callback supplied to api.generateSolution(url.href,form.get("name"),form.get("statement")|… inside $("#course").onsubmit.

**Inputs** No explicit parameters.

**Enclosing function** <code>$("#course").onsubmit</code>

**Calls** <code>JSON.stringify</code>, <code>form.get</code>, <code>render</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
()=>{if(stack[pos]==="solution/"+JSON.stringify([url.href,form.get("name")]))render()}
~~~
