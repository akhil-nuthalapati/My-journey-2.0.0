# dialog.oncancel

[Module](README.md) · [Source at line 42](../../../src/renderer/tour.js#L42)

Implements dialog.oncancel in setupGuide.

**Inputs** <code>e</code>

**Enclosing function** <code>setupGuide</code>

**Calls** <code>e.preventDefault</code>, <code>finish</code>

[See this feature in the running application](../../images/guide.png)

## Implementation

~~~javascript
e=>{e.preventDefault();finish();}
~~~
