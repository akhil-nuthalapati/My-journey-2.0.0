# dialog.querySelector('[data-next]').onclick

[Module](README.md) · [Source at line 41](../../../src/renderer/tour.js#L41)

Implements dialog.querySelector('[data-next]').onclick in setupGuide.

**Inputs** No explicit parameters.

**Enclosing function** <code>setupGuide</code>

**Calls** <code>finish</code>, <code>show</code>

[See this feature in the running application](../../images/guide.png)

## Implementation

~~~javascript
()=>{if(index===steps.length-1)finish();else {index++;show();}}
~~~
