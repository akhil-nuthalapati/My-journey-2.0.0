# Object.keys(tracks).find callback

[Module](README.md) · [Source at line 93](../../../src/renderer/app.js#L93)

Callback supplied to Object.keys(tracks).find inside startTask.

**Inputs** <code>k</code>

**Enclosing function** <code>startTask</code>

**Calls** <code>tracks[k].includes</code>

**Return expressions** <code>tracks[k].includes(subject.name)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
k=>tracks[k].includes(subject.name)
~~~
