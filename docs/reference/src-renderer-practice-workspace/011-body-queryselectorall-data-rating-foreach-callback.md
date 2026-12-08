# body.querySelectorAll("[data-rating]").forEach callback

[Module](README.md) · [Source at line 29](../../../src/renderer/practice-workspace.js#L29)

Callback supplied to body.querySelectorAll("[data-rating]").forEach inside practicePage.

**Inputs** <code>b</code>

**Enclosing function** <code>practicePage</code>

**Assignments** <code>b.onclick</code>

**Return expressions** <code>b.onclick=()=&gt;{recordRecall(state,url,title,b.dataset.rating);save();due();}</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
b=>b.onclick=()=>{recordRecall(state,url,title,b.dataset.rating);save();due();}
~~~
