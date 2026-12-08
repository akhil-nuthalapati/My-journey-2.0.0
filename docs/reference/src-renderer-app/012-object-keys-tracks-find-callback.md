# Object.keys(tracks).find callback

[Module](README.md) · [Source at line 78](../../../src/renderer/app.js#L78)

Callback supplied to Object.keys(tracks).find inside nextLesson.

**Inputs** <code>k</code>

**Enclosing function** <code>nextLesson</code>

**Calls** <code>tracks[k].includes</code>

**Return expressions** <code>tracks[k].includes("JDBC")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
k=>tracks[k].includes("JDBC")
~~~
