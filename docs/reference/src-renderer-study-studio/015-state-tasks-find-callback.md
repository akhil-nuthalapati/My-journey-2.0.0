# state.tasks.find callback

[Module](README.md) · [Source at line 30](../../../src/renderer/study-studio.js#L30)

Callback supplied to state.tasks.find inside q("[data-undo]").onclick.

**Inputs** <code>t</code>

**Enclosing function** <code>q("[data-undo]").onclick</code>

**Return expressions** <code>t.id===m.id</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
t=>t.id===m.id
~~~
