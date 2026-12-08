# tasks.filter callback

[Module](README.md) · [Source at line 6](../../../src/renderer/workspace-tools.js#L6)

Callback supplied to tasks.filter inside previewRepair.

**Inputs** <code>t</code>

**Enclosing function** <code>previewRepair</code>

**Return expressions** <code>!t.done&amp;&amp;t.date&lt;today</code>

[See this feature in the running application](../../images/repair.png)

## Implementation

~~~javascript
t=>!t.done&&t.date<today
~~~
