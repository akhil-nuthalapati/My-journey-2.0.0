# document.addEventListener(pointermove) callback

[Module](README.md) · [Source at line 68](../../../src/renderer/companions.js#L68)

Callback supplied to document.addEventListener for pointermove.

**Inputs** <code>e</code>

**Calls** <code>notice</code>

**Return expressions** <code>notice(e.clientX,e.clientY,e.target)</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
e=>notice(e.clientX,e.clientY,e.target)
~~~
