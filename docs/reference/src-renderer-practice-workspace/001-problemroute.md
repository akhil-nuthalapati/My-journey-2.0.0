# problemRoute

[Module](README.md) · [Source at line 7](../../../src/renderer/practice-workspace.js#L7)

Produces <code>"work/"+JSON.stringify([url,title,tab])</code>.

**Inputs** <code>url</code>, <code>title</code>, <code>tab="Question"</code>

**Calls** <code>JSON.stringify</code>

**Return expressions** <code>"work/"+JSON.stringify([url,title,tab])</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
function problemRoute(url,title,tab="Question"){
  return "work/"+JSON.stringify([url,title,tab]);
}
~~~
