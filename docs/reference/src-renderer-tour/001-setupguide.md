# setupGuide

[Module](README.md) · [Source at line 9](../../../src/renderer/tour.js#L9)

Mount the guide and restore the learner’s original navigation when it closes.

**Inputs** <code>{nav,state,save,capture}</code>

**Calls** <code>document.querySelector</code>, <code>document.createElement</code>, <code>dialog.setAttribute</code>, <code>document.body.append</code>, <code>dialog.querySelector</code>

**Assignments** <code>dialog.className</code>, <code>dialog.innerHTML</code>, <code>trigger.textContent</code>, <code>trigger.onclick</code>, <code>dialog.querySelector('[data-skip]').onclick</code>, <code>dialog.querySelector('[data-prev]').onclick</code>, <code>dialog.querySelector('[data-next]').onclick</code>, <code>dialog.oncancel</code>

[See this feature in the running application](../../images/guide.png)

## Implementation

~~~javascript
function setupGuide({nav,state,save,capture}){
  const trigger=document.querySelector('#open-guide');
  const dialog=document.createElement('dialog');
  dialog.className='workspace-guide';
  dialog.setAttribute('aria-labelledby','guide-title');
  dialog.innerHTML='<small></small><h2 id="guide-title"></h2><p></p><div class="guide-actions"><button data-skip>Skip tour</button><button data-prev>Back</button><button data-next class="primary">Next</button></div>';
  document.body.append(dialog);
  let index=0, restore;
  function show(){
    const [route,title,text]=steps[index];
    nav(route);
    dialog.querySelector('small').textContent='Workspace guide · '+(index+1)+' of '+steps.length;
    dialog.querySelector('h2').textContent=title;
    dialog.querySelector('p').textContent=text;
    dialog.querySelector('[data-prev]').disabled=index===0;
    dialog.querySelector('[data-next]').textContent=index===steps.length-1?'Finish':'Next';
    if(!dialog.open)dialog.showModal();
    if(state.preferences.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      dialog.animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:180});
  }
  function finish(){
    dialog.close();
    state.preferences.guideSeen=true;
    save();
    restore();
    trigger.textContent='Workspace guide';
    trigger.focus();
  }
  trigger.textContent=state.preferences.guideSeen?'Workspace guide':'Take a workspace tour';
  trigger.onclick=()=>{restore=capture();index=0;show();};
  dialog.querySelector('[data-skip]').onclick=finish;
  dialog.querySelector('[data-prev]').onclick=()=>{index--;show();};
  dialog.querySelector('[data-next]').onclick=()=>{if(index===steps.length-1)finish();else {index++;show();}};
  dialog.oncancel=e=>{e.preventDefault();finish();};
}
~~~
