# body.querySelector("[data-full]").onclick

[Module](README.md) · [Source at line 51](../../../src/renderer/practice-workspace.js#L51)

Implements body.querySelector("[data-full]").onclick in practicePage.

**Inputs** No explicit parameters.

**Enclosing function** <code>practicePage</code>

**Calls** <code>body.querySelector</code>, <code>api.statement</code>, <code>save</code>

**Assignments** <code>box.hidden</code>, <code>box.textContent</code>, <code>record.statement</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
async()=>{
      const box=body.querySelector("pre");
      box.hidden=false;box.textContent="Loading question…";
      try {const statement=custom?.statement||record.statement||await api.statement(url);
        box.textContent=statement||"Open the original problem to see its full statement.";
        if(statement&&!record.statement){record.statement=statement;save();}
      }catch{box.textContent="The provider is unavailable. You can still use your saved attempt.";}
    }
~~~
