# bindScene

[Module](README.md) · [Source at line 59](../../../src/renderer/companions.js#L59)

Coordinates <code>clear</code>.

**Inputs** <code>scene</code>, <code>enabled</code>

**Calls** <code>clear</code>

**Assignments** <code>active</code>, <code>scene.enabled</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function bindScene(scene,enabled){if(active!==scene||enabled!==active?.enabled){clear();active=scene;scene.enabled=enabled}}
~~~
