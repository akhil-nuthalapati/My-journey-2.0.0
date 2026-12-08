# Object.values(tracks).flat().some callback

[Module](README.md) · [Source at line 90](../../../src/renderer/app.js#L90)

Callback supplied to Object.values(tracks).flat().some inside startTask.

**Inputs** <code>name</code>

**Enclosing function** <code>startTask</code>

**Calls** <code>text.includes</code>, <code>name.toLowerCase</code>

**Return expressions** <code>text.includes(name.toLowerCase())</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
name=>text.includes(name.toLowerCase())
~~~
