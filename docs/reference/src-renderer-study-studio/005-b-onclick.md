# b.onclick

[Module](README.md) · [Source at line 13](../../../src/renderer/study-studio.js#L13)

Implements b.onclick in host.querySelectorAll("[data-tab]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>host.querySelectorAll("[data-tab]").forEach callback</code>

**Calls** <code>draw</code>

**Assignments** <code>section</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{section=b.dataset.tab;draw();}
~~~
