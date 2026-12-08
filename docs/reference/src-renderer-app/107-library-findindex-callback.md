# library.findIndex callback

[Module](README.md) · [Source at line 737](../../../src/renderer/app.js#L737)

Callback supplied to library.findIndex inside document.onclick.

**Inputs** <code>s</code>

**Enclosing function** <code>document.onclick</code>

**Return expressions** <code>s.name === tracks[v][0]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(s) => s.name === tracks[v][0]
~~~
