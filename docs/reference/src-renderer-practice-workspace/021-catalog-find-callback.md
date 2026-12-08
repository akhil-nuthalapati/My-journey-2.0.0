# catalog.find callback

[Module](README.md) · [Source at line 62](../../../src/renderer/practice-workspace.js#L62)

Callback supplied to catalog.find inside nextProblem.

**Inputs** <code>p</code>

**Enclosing function** <code>nextProblem</code>

**Return expressions** <code>!state.reviewed["https://leetcode.com/problems/"+p.slug+"/"]</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
p=>!state.reviewed["https://leetcode.com/problems/"+p.slug+"/"]
~~~
