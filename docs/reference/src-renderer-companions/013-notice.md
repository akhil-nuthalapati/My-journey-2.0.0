# notice

[Module](README.md) · [Source at line 60](../../../src/renderer/companions.js#L60)

Coordinates <code>active.classList.remove</code>, <code>requestAnimationFrame</code>, <code>target.closest</code>, <code>clearTimeout</code>.

**Inputs** <code>x</code>, <code>y</code>, <code>target</code>

**Calls** <code>active.classList.remove</code>, <code>requestAnimationFrame</code>, <code>target.closest</code>, <code>clearTimeout</code>, <code>setTimeout</code>

**Assignments** <code>point</code>, <code>frame</code>, <code>hoverTarget</code>, <code>timer</code>, <code>settle</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function notice(x,y,target){
 if(!active?.enabled||document.hidden)return;
 point=[x,y];active.classList.remove('settled');
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;const s=active.querySelector('.habitat');if(!s)return;const [dx,dy,angle]=moves[s.dataset.behavior];const nx=Math.max(-1,Math.min(1,point[0]/innerWidth*2-1)),ny=Math.max(-1,Math.min(1,point[1]/innerHeight*2-1));active.style.setProperty('--dx',dx*nx+'px');active.style.setProperty('--dy',dy*ny+'px');active.style.setProperty('--angle',angle*nx+'deg')});
 const row=target.closest('summary,.problem,.task,select,.track-head,button,article li');
 if(row!==hoverTarget){clearTimeout(timer);hoverTarget=row;active.classList.remove('attending');if(row)timer=setTimeout(()=>active?.classList.add('attending'),220)}
 clearTimeout(settle);settle=setTimeout(()=>active?.classList.add('settled'),2600)
}
~~~
