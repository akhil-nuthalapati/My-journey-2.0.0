# library.flatMap callback

[Module](README.md) · [Source at line 92](../../../src/renderer/app.js#L92)

Callback supplied to library.flatMap inside startTask.

**Inputs** <code>subject</code>, <code>i</code>

**Enclosing function** <code>startTask</code>

**Calls** <code>subject.concepts.map</code>

**Return expressions** <code>subject.concepts.map(c=&gt;({subject,i,c,rank:score(subject.name)*2+score(c.name)}))</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(subject,i)=>subject.concepts.map(c=>({subject,i,c,rank:score(subject.name)*2+score(c.name)}))
~~~
