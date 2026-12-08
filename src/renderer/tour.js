const steps=[
  ['Today','Plan your day','Use Add task to schedule study time. Mark a task complete when you finish. Plan shows weekly workload and the year roadmap.'],
  ['Study Library','Follow a subject','Use the subject picker at the top right. Open a chapter to see concepts, patterns and practice questions.'],
  ['NeetCode 150','Find your next problem','Filter by category or search by title. Choose Practice to read the question, write an attempt, and then reveal hints or solutions. Mark problems for revision to find them in Progress.'],
  ['Accuracy lab','Read the test evidence','Open an approach to see which languages were tested and how the returned result compares with the expected answer.'],
  ['Practice Platforms','Open a practice platform','Choose a platform to open its online workspace. Use the viewer’s back control to return to studying.'],
  ['Settings','Choose your model','Select an installed Ollama model for new drafts. Use Refresh models after adding a model. Appearance and reading preferences are here too.']
];
export function setupGuide({nav,state,save,capture}){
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
