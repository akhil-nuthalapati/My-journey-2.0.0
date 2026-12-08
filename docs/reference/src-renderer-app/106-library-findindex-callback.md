# library.findIndex callback

[Module](README.md) · [Source at line 730](../../../src/renderer/app.js#L730)

Callback supplied to library.findIndex inside document.onclick.

**Inputs** <code>s</code>

**Enclosing function** <code>document.onclick</code>

**Return expressions** <code>s.name === v</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(s) => s.name === v
~~~
