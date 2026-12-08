# select.onchange

[Module](README.md) · [Source at line 592](../../../src/renderer/app.js#L592)

Implements select.onchange in render.

**Inputs** No explicit parameters.

**Enclosing function** <code>render</code>

**Calls** <code>save</code>

**Assignments** <code>state.studio.mastery[route]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
()=>{if(select.value==="Unrated")delete state.studio.mastery[route];else state.studio.mastery[route]={title:concept,level:select.value};save();}
~~~
