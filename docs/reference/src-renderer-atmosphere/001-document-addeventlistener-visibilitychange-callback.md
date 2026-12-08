# document.addEventListener(visibilitychange) callback

[Module](README.md) · [Source at line 26](../../../src/renderer/atmosphere.js#L26)

Callback supplied to document.addEventListener for visibilitychange.

**Inputs** No explicit parameters.

**Calls** <code>document.body.classList.toggle</code>

**Return expressions** <code>document.body.classList.toggle("scene-suspended",document.hidden)</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
()=>document.body.classList.toggle("scene-suspended",document.hidden)
~~~
