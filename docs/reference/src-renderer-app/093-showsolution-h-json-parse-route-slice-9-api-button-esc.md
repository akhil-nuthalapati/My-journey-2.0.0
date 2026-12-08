# showSolution(h,...JSON.parse(route.slice(9)),{api,button,escape,state,save}).catch callback

[Module](README.md) · [Source at line 616](../../../src/renderer/app.js#L616)

Callback supplied to showSolution(h,...JSON.parse(route.slice(9)),{api,button,escape,state… inside render.

**Inputs** <code>e</code>

**Enclosing function** <code>render</code>

**Assignments** <code>h.textContent</code>

**Return expressions** <code>h.textContent=e.message</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
e=>h.textContent=e.message
~~~
