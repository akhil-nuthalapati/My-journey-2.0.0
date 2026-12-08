# setTimeout callback

[Module](README.md) · [Source at line 72](../../../src/renderer/companions.js#L72)

Callback supplied to setTimeout inside sceneSignal.

**Inputs** No explicit parameters.

**Enclosing function** <code>sceneSignal</code>

**Calls** <code>active?.classList.remove</code>

**Return expressions** <code>active?.classList.remove('signal')</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
()=>active?.classList.remove('signal')
~~~
