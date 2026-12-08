# chapters.map callback

[Module](README.md) · [Source at line 420](../../../src/renderer/app.js#L420)

Callback supplied to chapters.map inside Object.entries(tracks)
        .map callback.

**Inputs** <code>item</code>, <code>i</code>

**Enclosing function** <code>Object.entries(tracks)
        .map callback</code>

**Return expressions** <code>[item.name, -i - 1]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(item, i) => [item.name, -i - 1]
~~~
