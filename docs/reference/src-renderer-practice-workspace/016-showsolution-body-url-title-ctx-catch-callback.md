# showSolution(body,url,title,ctx).catch callback

[Module](README.md) · [Source at line 40](../../../src/renderer/practice-workspace.js#L40)

Callback supplied to showSolution(body,url,title,ctx).catch inside practicePage.

**Inputs** <code>e</code>

**Enclosing function** <code>practicePage</code>

**Assignments** <code>body.textContent</code>

**Return expressions** <code>body.textContent=e.message</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
e=>body.textContent=e.message
~~~
