# item.sources.map callback

[Module](README.md) · [Source at line 155](../../../src/renderer/study.js#L155)

Callback supplied to item.sources.map inside studyView.

**Inputs** <code>s</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>button</code>

**Return expressions** <code>button(s.title, "link", s.url)</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(s) => button(s.title, "link", s.url)
~~~
