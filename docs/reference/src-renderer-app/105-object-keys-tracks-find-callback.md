# Object.keys(tracks).find callback

[Module](README.md) · [Source at line 729](../../../src/renderer/app.js#L729)

Callback supplied to Object.keys(tracks).find inside document.onclick.

**Inputs** <code>k</code>

**Enclosing function** <code>document.onclick</code>

**Calls** <code>tracks[k].includes</code>

**Return expressions** <code>tracks[k].includes(v)</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(k) => tracks[k].includes(v)
~~~
