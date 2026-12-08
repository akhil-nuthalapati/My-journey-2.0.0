# $("#restore-backup").onclick

[Module](README.md) · [Source at line 594](../../../src/renderer/app.js#L594)

Implements $("#restore-backup").onclick in render.

**Inputs** No explicit parameters.

**Enclosing function** <code>render</code>

**Calls** <code>$</code>, <code>api.readBackup</code>, <code>upgrade</code>, <code>target.querySelector</code>, <code>target.querySelectorAll("[data-restore-mode]").forEach</code>, <code>target.querySelectorAll</code>

**Assignments** <code>target.innerHTML</code>, <code>target.querySelector("[data-cancel]").onclick</code>, <code>target.textContent</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async()=>{
    const target=$("#restore-preview");
    try{
      const raw=await api.readBackup();if(!raw)return;
      const incoming=upgrade(raw,baseline);
      target.innerHTML="<p>"+incoming.tasks.length+" tasks · "+(incoming.studio?.chats?.length||0)+" conversations. Merge keeps current records on conflicts. Replace overwrites this workspace; a recovery copy is saved first.</p><button data-restore-mode='merge'>Merge backup</button> <button data-restore-mode='replace'>Replace workspace</button> <button data-cancel>Cancel</button>";
      target.querySelector("[data-cancel]").onclick=()=>target.replaceChildren();
      target.querySelectorAll("[data-restore-mode]").forEach(btn=>btn.onclick=async()=>{try{if(tutor.isBusy())throw Error("Finish or stop the tutor reply before restoring a workspace.");
        const restored=btn.dataset.restoreMode==="merge"?mergeWorkspace(state,incoming):incoming;
        restored.practice??={item:0,records:{},interview:false};restored.problemWork??={};initializeTools(restored);
        await api.restoreWorkspace(restored);
        Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,restored);
        tutor.reset();currentTheme=state.preferences.lastTheme||state.preferences.defaultTheme||"Journey";
        stack=["Today"];pos=0;positions.length=0;$("#search").value="";render();}catch(e){target.textContent=e.message;}});
    }catch(e){target.textContent=e.message;}
  }
~~~
