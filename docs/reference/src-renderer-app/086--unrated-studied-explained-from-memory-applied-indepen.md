# ["Unrated","Studied","Explained from memory","Applied independently"].forEach callback

[Module](README.md) · [Source at line 591](../../../src/renderer/app.js#L591)

Callback supplied to ["Unrated","Studied","Explained from memory","Applied independently"]… inside render.

**Inputs** <code>l</code>

**Enclosing function** <code>render</code>

**Calls** <code>select.add</code>

**Return expressions** <code>select.add(new Option(l,l))</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
l=>select.add(new Option(l,l))
~~~
