# window.onresize

[Module](README.md) · [Source at line 895](../../../src/renderer/app.js#L895)

Implements window.onresize.

**Inputs** No explicit parameters.

**Calls** <code>$</code>, <code>api.browserAction</code>, <code>bounds</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
() => {
  if ($("#web") || $("#platform-frame")) api.browserAction("resize", bounds());
}
~~~
