# state.tasks.find callback

[Module](README.md) · [Source at line 35](../../../src/renderer/study-studio.js#L35)

Callback supplied to state.tasks.find inside moves.filter callback.

**Inputs** <code>t</code>

**Enclosing function** <code>moves.filter callback</code>

**Return expressions** <code>t.id===m.id</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
t=>t.id===m.id
~~~
