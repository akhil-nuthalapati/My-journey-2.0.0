# tasks.filter(t=>!t.done&&t.date<today).sort callback

[Module](README.md) · [Source at line 6](../../../src/renderer/workspace-tools.js#L6)

Callback supplied to tasks.filter(t=>!t.done&&t.date<today).sort inside previewRepair.

**Inputs** <code>a</code>, <code>b</code>

**Enclosing function** <code>previewRepair</code>

**Calls** <code>a.date.localeCompare</code>

**Return expressions** <code>a.date.localeCompare(b.date)</code>

[See this feature in the running application](../../images/repair.png)

## Implementation

~~~javascript
(a,b)=>a.date.localeCompare(b.date)
~~~
