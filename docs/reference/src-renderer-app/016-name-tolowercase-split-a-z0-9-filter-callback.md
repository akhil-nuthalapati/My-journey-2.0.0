# name.toLowerCase().split(/[^a-z0-9]+/).filter callback

[Module](README.md) · [Source at line 89](../../../src/renderer/app.js#L89)

Callback supplied to name.toLowerCase().split(/[^a-z0-9]+/).filter inside score.

**Inputs** <code>w</code>

**Enclosing function** <code>score</code>

**Calls** <code>text.includes</code>

**Return expressions** <code>w.length&gt;2&amp;&amp;text.includes(w)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
w=>w.length>2&&text.includes(w)
~~~
