# recordRecall

[Module](README.md) · [Source at line 87](../../../src/renderer/study-assistant.js#L87)

Calculate the next due date from a self-rating and the previous practice interval.

**Inputs** <code>state</code>, <code>url</code>, <code>title</code>, <code>rating</code>

**Calls** <code>Math.min</code>, <code>Math.max</code>, <code>recallDate</code>

**Assignments** <code>state.studio.recall[url]</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function recordRecall(state,url,title,rating){
  const prev=state.studio.recall[url];
  const interval=rating==="Independent"?Math.min(45,Math.max(3,(prev?.interval||1)*2)):rating==="Used a hint"?2:1;
  state.studio.recall[url]={title,rating,interval,due:recallDate(interval)};
}
~~~
