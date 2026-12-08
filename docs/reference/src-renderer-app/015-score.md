# score

[Module](README.md) · [Source at line 89](../../../src/renderer/app.js#L89)

Produces <code>name.toLowerCase().split(/[^a-z0-9]+/).filter(w=&gt;w.length&gt;2&amp;&amp;text.includes(w)).length</code> inside startTask.

**Inputs** <code>name</code>

**Enclosing function** <code>startTask</code>

**Calls** <code>name.toLowerCase().split(/[^a-z0-9]+/).filter</code>, <code>name.toLowerCase().split</code>, <code>name.toLowerCase</code>

**Return expressions** <code>name.toLowerCase().split(/[^a-z0-9]+/).filter(w=&gt;w.length&gt;2&amp;&amp;text.includes(w)).length</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(name)=>name.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&text.includes(w)).length
~~~
