# initializeTools

[Module](README.md) · [Source at line 5](../../../src/renderer/study-assistant.js#L5)

Supply missing studio arrays and dictionaries so earlier workspaces can use newer features.

**Inputs** <code>state</code>

**Assignments** <code>state.studio</code>, <code>s[key]</code>, <code>s.recall</code>, <code>s.mastery</code>

**Return expressions** <code>s</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function initializeTools(state){
  state.studio??={};
  const s=state.studio;
  for(const key of ["mistakes","projects","chats","mocks"])s[key]??=[];
  s.recall??={};s.mastery??={};
  return s;
}
~~~
