# target.querySelectorAll("[data-restore-mode]").forEach callback

[Module](README.md) · [Source at line 601](../../../src/renderer/app.js#L601)

Callback supplied to target.querySelectorAll("[data-restore-mode]").forEach inside $("#restore-backup").onclick.

**Inputs** <code>btn</code>

**Enclosing function** <code>$("#restore-backup").onclick</code>

**Assignments** <code>btn.onclick</code>

**Return expressions** <code>btn.onclick=async()=&gt;{try{if(tutor.isBusy())throw Error("Finish or stop the tutor reply before restoring a workspace.")…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
btn=>btn.onclick=async()=>{try{if(tutor.isBusy())throw Error("Finish or stop the tutor reply before restoring a workspace.");
        const restored=btn.dataset.restoreMode==="merge"?mergeWorkspace(state,incoming):incoming;
        restored.practice??={item:0,records:{},interview:false};restored.problemWork??={};initializeTools(restored);
        await api.restoreWorkspace(restored);
        Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,restored);
        tutor.reset();currentTheme=state.preferences.lastTheme||state.preferences.defaultTheme||"Journey";
        stack=["Today"];pos=0;positions.length=0;$("#search").value="";render();}catch(e){target.textContent=e.message;}}
~~~
