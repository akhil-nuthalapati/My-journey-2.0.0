# names.map callback

[Module](README.md) · [Source at line 206](../../../src/renderer/study.js#L206)

Callback supplied to names.map inside studyView.

**Inputs** <code>n</code>, <code>i</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>button</code>

**Return expressions** <code>button((i+1)+". "+n,"lesson",n,n===concept?"active":"")</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(n,i)=>button((i+1)+". "+n,"lesson",n,n===concept?"active":"")
~~~
