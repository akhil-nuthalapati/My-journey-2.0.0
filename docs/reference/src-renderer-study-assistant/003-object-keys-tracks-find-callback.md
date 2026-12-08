# Object.keys(tracks).find callback

[Module](README.md) · [Source at line 15](../../../src/renderer/study-assistant.js#L15)

Callback supplied to Object.keys(tracks).find inside makeIndex.

**Inputs** <code>k</code>

**Enclosing function** <code>makeIndex</code>

**Calls** <code>tracks[k].includes</code>

**Return expressions** <code>tracks[k].includes(subject.name)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
k=>tracks[k].includes(subject.name)
~~~
