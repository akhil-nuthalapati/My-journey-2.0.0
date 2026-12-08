# document.addEventListener(visibilitychange) callback

[Module](README.md) · [Source at line 70](../../../src/renderer/companions.js#L70)

Callback supplied to document.addEventListener for visibilitychange.

**Inputs** No explicit parameters.

**Calls** <code>clear</code>, <code>active?.classList.add</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
()=>{clear();if(document.hidden)active?.classList.add('settled')}
~~~
