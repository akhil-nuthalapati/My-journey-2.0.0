# paint

[Module](README.md) · [Source at line 55](../../../src/renderer/worlds.js#L55)

Apply subject colors, illustrations, scene visibility and motion preferences.

**Inputs** <code>key</code>, <code>p</code>

**Calls** <code>paintAtmosphere</code>, <code>document.querySelector</code>, <code>document.createElement</code>, <code>scene.setAttribute</code>, <code>document.querySelector('aside small').before</code>, <code>parseInt</code>, <code>base.slice</code>, <code>b.style.setProperty</code>, <code>scene.style.setProperty</code>, <code>illustration</code>, <code>bindScene</code>

**Assignments** <code>scene</code>, <code>scene.className</code>, <code>b.dataset.world</code>, <code>b.dataset.dark</code>, <code>scene.dataset.move</code>, <code>scene.innerHTML</code>, <code>scene.hidden</code>, <code>scene.dataset.loop</code>, <code>scene.dataset.react</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
function paint(key,p){
 const b=document.body,[name,mark,base,ink,shape,motion]=worlds[key]||worlds.Journey;
 paintAtmosphere(key,shape,p);
 let scene=document.querySelector('.ambient');
 if(!scene){scene=document.createElement('div');scene.className='ambient';scene.setAttribute('aria-hidden','true');document.querySelector('aside small').before(scene)}
 if(b.dataset.world!==key){
 b.dataset.world=key;b.dataset.dark=parseInt(base.slice(1,3),16)<90?'yes':'no';
 b.style.setProperty('--base',base);b.style.setProperty('--ink',ink);
 scene.dataset.move=motion;scene.style.setProperty('--move',motion==='turn'?'turnPage':motion);
 scene.innerHTML='<div class="stage">'+illustration(key,shape,art)+(shape==='fish'?'<i class="bubbles">○ ◦ ○</i>':'')+'</div><span>'+mark+' &nbsp;'+name+'</span>'
 }
 scene.hidden=p.scenes===false;scene.dataset.loop=p.ambientLoop===false?"off":"on";scene.dataset.react=p.reactive===false?"off":"on";bindScene(scene,!scene.hidden && p.reactive!==false)
}
~~~
