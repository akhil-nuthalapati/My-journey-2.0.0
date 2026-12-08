# api.solution(url).then callback

[Module](README.md) · [Source at line 44](../../../src/renderer/practice-workspace.js#L44)

Callback supplied to api.solution(url).then inside practicePage.

**Inputs** <code>data</code>

**Enclosing function** <code>practicePage</code>

**Assignments** <code>target.textContent</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
data=>{
      const methods=(data.collection||data.reference||data.draft)?.methods;
      target.textContent=methods?.length?"Explore "+methods[methods.length-1].name+". Which information would you need to maintain at each step?":"Trace your smallest example, then try a boundary case that changes the result.";
    }
~~~
