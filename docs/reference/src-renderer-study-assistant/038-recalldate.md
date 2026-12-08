# recallDate

[Module](README.md) · [Source at line 86](../../../src/renderer/study-assistant.js#L86)

Produces <code>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")</code>.

**Inputs** <code>days</code>

**Calls** <code>d.setDate</code>, <code>d.getDate</code>, <code>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()…</code>, <code>d.getFullYear</code>, <code>String(d.getMonth()+1).padStart</code>, <code>String</code>, <code>d.getMonth</code>, <code>String(d.getDate()).padStart</code>

**Return expressions** <code>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function recallDate(days){const d=new Date();d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
~~~
