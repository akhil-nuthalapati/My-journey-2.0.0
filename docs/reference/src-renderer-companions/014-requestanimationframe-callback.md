# requestAnimationFrame callback

[Module](README.md) · [Source at line 63](../../../src/renderer/companions.js#L63)

Callback supplied to requestAnimationFrame inside notice.

**Inputs** No explicit parameters.

**Enclosing function** <code>notice</code>

**Calls** <code>active.querySelector</code>, <code>Math.max</code>, <code>Math.min</code>, <code>active.style.setProperty</code>

**Assignments** <code>frame</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
()=>{frame=0;const s=active.querySelector('.habitat');if(!s)return;const [dx,dy,angle]=moves[s.dataset.behavior];const nx=Math.max(-1,Math.min(1,point[0]/innerWidth*2-1)),ny=Math.max(-1,Math.min(1,point[1]/innerHeight*2-1));active.style.setProperty('--dx',dx*nx+'px');active.style.setProperty('--dy',dy*ny+'px');active.style.setProperty('--angle',angle*nx+'deg')}
~~~
