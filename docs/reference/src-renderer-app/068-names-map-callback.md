# names.map callback

[Module](README.md) · [Source at line 421](../../../src/renderer/app.js#L421)

Callback supplied to names.map inside Object.entries(tracks)
        .map callback.

**Inputs** <code>n</code>

**Enclosing function** <code>Object.entries(tracks)
        .map callback</code>

**Calls** <code>library.findIndex</code>

**Return expressions** <code>[n, library.findIndex((s) =&gt; s.name === n)]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(n) => [n, library.findIndex((s) => s.name === n)]
~~~
