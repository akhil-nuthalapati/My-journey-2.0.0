# setTimeout callback

[Module](README.md) · [Source at line 66](../../../src/renderer/companions.js#L66)

Callback supplied to setTimeout inside notice.

**Inputs** No explicit parameters.

**Enclosing function** <code>notice</code>

**Calls** <code>active?.classList.add</code>

**Return expressions** <code>active?.classList.add('settled')</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
()=>active?.classList.add('settled')
~~~
