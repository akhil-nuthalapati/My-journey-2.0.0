# document.addEventListener(focusin) callback

[Module](README.md) · [Source at line 69](../../../src/renderer/companions.js#L69)

Callback supplied to document.addEventListener for focusin.

**Inputs** <code>e</code>

**Calls** <code>e.target.getBoundingClientRect</code>, <code>notice</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
e=>{const b=e.target.getBoundingClientRect();notice(b.x+b.width/2,b.y+b.height/2,e.target)}
~~~
