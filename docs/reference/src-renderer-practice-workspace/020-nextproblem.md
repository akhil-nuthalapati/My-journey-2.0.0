# nextProblem

[Module](README.md) · [Source at line 61](../../../src/renderer/practice-workspace.js#L61)

Find the first unsolved NeetCode item and produce its question route.

**Inputs** <code>state</code>

**Calls** <code>catalog.find</code>, <code>problemRoute</code>

**Return expressions** <code>item&amp;&amp;problemRoute("https://leetcode.com/problems/"+item.slug+"/",item.title)</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
function nextProblem(state){
  const item=catalog.find(p=>!state.reviewed["https://leetcode.com/problems/"+p.slug+"/"]);
  return item&&problemRoute("https://leetcode.com/problems/"+item.slug+"/",item.title);
}
~~~
