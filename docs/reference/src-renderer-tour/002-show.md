# show

[Module](README.md) · [Source at line 17](../../../src/renderer/tour.js#L17)

Coordinates <code>nav</code>, <code>dialog.querySelector</code>, <code>dialog.showModal</code>, <code>matchMedia</code> inside setupGuide.

**Inputs** No explicit parameters.

**Enclosing function** <code>setupGuide</code>

**Calls** <code>nav</code>, <code>dialog.querySelector</code>, <code>dialog.showModal</code>, <code>matchMedia</code>, <code>dialog.animate</code>

**Assignments** <code>dialog.querySelector('small').textContent</code>, <code>dialog.querySelector('h2').textContent</code>, <code>dialog.querySelector('p').textContent</code>, <code>dialog.querySelector('[data-prev]').disabled</code>, <code>dialog.querySelector('[data-next]').textContent</code>

[See this feature in the running application](../../images/guide.png)

## Implementation

~~~javascript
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
~~~
