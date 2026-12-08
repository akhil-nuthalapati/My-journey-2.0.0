# Object.entries(state.problemWork).filter(([,r])=>r[key]).map callback

[Module](README.md) · [Source at line 66](../../../src/renderer/practice-workspace.js#L66)

Callback supplied to Object.entries(state.problemWork).filter(([,r])=>r[key]).map inside workList.

**Inputs** <code>[url,r]</code>

**Enclosing function** <code>workList</code>

**Calls** <code>button</code>, <code>problemRoute</code>

**Return expressions** <code>button(r.title,"nav",problemRoute(url,r.title))</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
([url,r])=>button(r.title,"nav",problemRoute(url,r.title))
~~~
