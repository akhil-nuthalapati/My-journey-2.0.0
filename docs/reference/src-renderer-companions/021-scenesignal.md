# sceneSignal

[Module](README.md) · [Source at line 72](../../../src/renderer/companions.js#L72)

Coordinates <code>active.classList.remove</code>, <code>active.classList.add</code>, <code>clearTimeout</code>, <code>setTimeout</code>.

**Inputs** No explicit parameters.

**Calls** <code>active.classList.remove</code>, <code>active.classList.add</code>, <code>clearTimeout</code>, <code>setTimeout</code>

**Assignments** <code>timer</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function sceneSignal(){if(!active?.enabled)return;active.classList.remove('signal');void active.offsetWidth;active.classList.add('signal');clearTimeout(timer);timer=setTimeout(()=>active?.classList.remove('signal'),1500)}
~~~
