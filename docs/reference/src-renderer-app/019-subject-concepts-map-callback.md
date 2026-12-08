# subject.concepts.map callback

[Module](README.md) · [Source at line 92](../../../src/renderer/app.js#L92)

Callback supplied to subject.concepts.map inside library.flatMap callback.

**Inputs** <code>c</code>

**Enclosing function** <code>library.flatMap callback</code>

**Calls** <code>score</code>

**Return expressions** <code>{subject,i,c,rank:score(subject.name)*2+score(c.name)}</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
c=>({subject,i,c,rank:score(subject.name)*2+score(c.name)})
~~~
