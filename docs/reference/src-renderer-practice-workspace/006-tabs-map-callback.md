# tabs.map callback

[Module](README.md) · [Source at line 18](../../../src/renderer/practice-workspace.js#L18)

Callback supplied to tabs.map inside practicePage.

**Inputs** <code>t</code>

**Enclosing function** <code>practicePage</code>

**Calls** <code>button</code>, <code>problemRoute</code>

**Return expressions** <code>button(t,"nav",problemRoute(url,title,t),t===tab?"active":"")</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
t=>button(t,"nav",problemRoute(url,title,t),t===tab?"active":"")
~~~
