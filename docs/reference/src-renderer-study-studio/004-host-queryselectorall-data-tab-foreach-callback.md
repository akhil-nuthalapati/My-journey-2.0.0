# host.querySelectorAll("[data-tab]").forEach callback

[Module](README.md) · [Source at line 13](../../../src/renderer/study-studio.js#L13)

Callback supplied to host.querySelectorAll("[data-tab]").forEach inside draw.

**Inputs** <code>b</code>

**Enclosing function** <code>draw</code>

**Assignments** <code>b.onclick</code>

**Return expressions** <code>b.onclick=()=&gt;{section=b.dataset.tab;draw();}</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
b=>b.onclick=()=>{section=b.dataset.tab;draw();}
~~~
