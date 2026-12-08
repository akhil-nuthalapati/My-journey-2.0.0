# document.addEventListener(pointerout) callback

[Module](README.md) · [Source at line 71](../../../src/renderer/companions.js#L71)

Callback supplied to document.addEventListener for pointerout.

**Inputs** <code>e</code>

**Calls** <code>clear</code>, <code>active?.classList.add</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
e=>{if(!e.relatedTarget){clear();active?.classList.add('settled')}}
~~~
