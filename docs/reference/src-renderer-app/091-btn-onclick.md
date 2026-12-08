# btn.onclick

[Module](README.md) · [Source at line 601](../../../src/renderer/app.js#L601)

Implements btn.onclick in target.querySelectorAll("[data-restore-mode]").forEach callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>target.querySelectorAll("[data-restore-mode]").forEach callback</code>

**Calls** <code>tutor.isBusy</code>, <code>Error</code>, <code>mergeWorkspace</code>, <code>initializeTools</code>, <code>api.restoreWorkspace</code>, <code>Object.keys(state).forEach</code>, <code>Object.keys</code>, <code>Object.assign</code>, <code>tutor.reset</code>, <code>$</code>, <code>render</code>

**Assignments** <code>restored.practice</code>, <code>restored.problemWork</code>, <code>currentTheme</code>, <code>stack</code>, <code>pos</code>, <code>positions.length</code>, <code>$("#search").value</code>, <code>target.textContent</code>

**Explicit errors** <code>Error("Finish or stop the tutor reply before restoring a workspace.")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async()=>{try{if(tutor.isBusy())throw Error("Finish or stop the tutor reply before restoring a workspace.");
        const restored=btn.dataset.restoreMode==="merge"?mergeWorkspace(state,incoming):incoming;
        restored.practice??={item:0,records:{},interview:false};restored.problemWork??={};initializeTools(restored);
        await api.restoreWorkspace(restored);
        Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,restored);
        tutor.reset();currentTheme=state.preferences.lastTheme||state.preferences.defaultTheme||"Journey";
        stack=["Today"];pos=0;positions.length=0;$("#search").value="";render();}catch(e){target.textContent=e.message;}}
~~~
