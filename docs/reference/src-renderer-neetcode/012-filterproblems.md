# filterProblems

[Module](README.md) · [Source at line 24](../../../src/renderer/neetcode.js#L24)

Apply title, solved-state and difficulty conditions and hide empty category groups.

**Inputs** <code>value=query</code>

**Calls** <code>document.querySelectorAll</code>, <code>group.querySelectorAll</code>, <code>row.querySelector</code>, <code>row.dataset.title.includes</code>, <code>value.trim().toLowerCase</code>, <code>value.trim</code>, <code>document.querySelector</code>

**Assignments** <code>query</code>, <code>row.hidden</code>, <code>group.hidden</code>, <code>total</code>, <code>document.querySelector('#nc-empty').hidden</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
function filterProblems(value=query){
  query=value;
  let total=0;
  for(const group of document.querySelectorAll('.nc-group')){
    let visible=0;
    for(const row of group.querySelectorAll('.nc-row')){
      const solved=row.querySelector("input").checked;
      row.hidden=(level!=="All" && row.querySelector(".nc-level").textContent!==level)||(statusFilter==="Solved" && !solved)||(statusFilter==="Unsolved" && solved)||!row.dataset.title.includes(value.trim().toLowerCase());
      if(!row.hidden) visible++;
    }
    group.hidden=!visible;
    total+=visible;
  }
  document.querySelector('#nc-empty').hidden=total>0;
}
~~~
