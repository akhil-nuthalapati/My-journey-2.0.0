# rows.map callback

[Module](README.md) · [Source at line 907](../../../src/renderer/app.js#L907)

Callback supplied to rows.map inside document.addEventListener(submit) callback.

**Inputs** <code>r</code>

**Enclosing function** <code>document.addEventListener(submit) callback</code>

**Calls** <code>button</code>

**Return expressions** <code>button(r.name, "platform-result", r.url)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(r) => button(r.name, "platform-result", r.url)
~~~
