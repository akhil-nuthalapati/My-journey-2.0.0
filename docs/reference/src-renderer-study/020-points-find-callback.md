# points.find callback

[Module](README.md) · [Source at line 169](../../../src/renderer/study.js#L169)

Callback supplied to points.find inside studyView.

**Inputs** <code>p</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>/^worked example&#124;^example/i.test</code>

**Return expressions** <code>/^worked example&amp;#124;^example/i.test(p)</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
p=>/^worked example|^example/i.test(p)
~~~
