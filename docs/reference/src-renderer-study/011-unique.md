# unique

[Module](README.md) · [Source at line 83](../../../src/renderer/study.js#L83)

Produces <code>[ ...new Map(problems.map((p) =&gt; [p.url, p])).values(), ]</code> inside studyView.

**Inputs** <code>problems</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>new Map(problems.map((p) =&gt; [p.url, p])).values</code>, <code>problems.map</code>

**Return expressions** <code>[ ...new Map(problems.map((p) =&gt; [p.url, p])).values(), ]</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(problems) => [
    ...new Map(problems.map((p) => [p.url, p])).values(),
  ]
~~~
