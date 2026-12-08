# b.onclick

[Module](README.md) · [Source at line 29](../../../src/renderer/practice-workspace.js#L29)

Implements b.onclick in body.querySelectorAll("[data-rating]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>body.querySelectorAll("[data-rating]").forEach callback</code>

**Calls** <code>recordRecall</code>, <code>save</code>, <code>due</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
()=>{recordRecall(state,url,title,b.dataset.rating);save();due();}
~~~
