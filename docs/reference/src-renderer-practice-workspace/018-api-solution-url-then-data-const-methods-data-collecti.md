# api.solution(url).then(data=>{ const methods=(data.collection&#124;&#124;data.reference&#124;&#124;data.draft)?.methods; target.textContent=methods?.length?"Explore "+methods[methods.length-1].name+". Which information would you need to maintain at each step?":"Trace your smallest example, then try a boundary case that changes the result."; }).catch callback

[Module](README.md) · [Source at line 47](../../../src/renderer/practice-workspace.js#L47)

Callback supplied to api.solution(url).then(data=>{
      const methods=(data.collection|… inside practicePage.

**Inputs** No explicit parameters.

**Enclosing function** <code>practicePage</code>

**Assignments** <code>target.textContent</code>

**Return expressions** <code>target.textContent="Trace the input one operation at a time."</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
()=>target.textContent="Trace the input one operation at a time."
~~~
