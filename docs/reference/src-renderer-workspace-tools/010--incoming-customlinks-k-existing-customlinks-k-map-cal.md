# [...(incoming.customLinks?.[k]&#124;&#124;[]),...(existing.customLinks?.[k]&#124;&#124;[])].map callback

[Module](README.md) · [Source at line 24](../../../src/renderer/workspace-tools.js#L24)

Callback supplied to [...(incoming.customLinks?.[k]||[]),...(existing.customLinks?.[k]||[]… inside mergeWorkspace.

**Inputs** <code>p</code>

**Enclosing function** <code>mergeWorkspace</code>

**Return expressions** <code>[p.url,p]</code>

[See this feature in the running application](../../images/repair.png)

## Implementation

~~~javascript
p=>[p.url,p]
~~~
