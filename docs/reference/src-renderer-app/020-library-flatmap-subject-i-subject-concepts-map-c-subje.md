# library.flatMap((subject,i)=>subject.concepts.map(c=>({subject,i,c,rank:score(subject.name)*2+score(c.name)}))).sort callback

[Module](README.md) · [Source at line 92](../../../src/renderer/app.js#L92)

Callback supplied to library.flatMap((subject,i)=>subject.concepts.map(c=>({subject,i,c,ra… inside startTask.

**Inputs** <code>a</code>, <code>b</code>

**Enclosing function** <code>startTask</code>

**Return expressions** <code>b.rank-a.rank</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(a,b)=>b.rank-a.rank
~~~
