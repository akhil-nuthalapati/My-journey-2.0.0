# workList

[Module](README.md) · [Source at line 65](../../../src/renderer/practice-workspace.js#L65)

Produces <code>Object.entries(state.problemWork).filter(([,r])=&gt;r[key]).map(([url,r])=&gt;button(r.title,"nav",problemRoute(url,r.title))…</code>.

**Inputs** <code>state</code>, <code>key</code>, <code>button</code>

**Calls** <code>Object.entries(state.problemWork).filter(([,r])=&gt;r[key]).map(([url,r])=&gt;bu…</code>, <code>Object.entries(state.problemWork).filter(([,r])=&gt;r[key]).map</code>, <code>Object.entries(state.problemWork).filter</code>, <code>Object.entries</code>

**Return expressions** <code>Object.entries(state.problemWork).filter(([,r])=&gt;r[key]).map(([url,r])=&gt;button(r.title,"nav",problemRoute(url,r.title))…</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
function workList(state,key,button){
  return Object.entries(state.problemWork).filter(([,r])=>r[key]).map(([url,r])=>button(r.title,"nav",problemRoute(url,r.title))).join(" ");
}
~~~
