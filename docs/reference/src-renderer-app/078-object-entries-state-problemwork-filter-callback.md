# Object.entries(state.problemWork).filter callback

[Module](README.md) · [Source at line 499](../../../src/renderer/app.js#L499)

Callback supplied to Object.entries(state.problemWork).filter inside render.

**Inputs** <code>[u,r]</code>

**Enclosing function** <code>render</code>

**Return expressions** <code>r.attempt&amp;#124;&amp;#124;r.read&amp;#124;&amp;#124;state.reviewed[u]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([u,r])=>r.attempt||r.read||state.reviewed[u]
~~~
