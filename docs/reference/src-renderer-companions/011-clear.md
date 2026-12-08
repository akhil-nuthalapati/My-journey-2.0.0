# clear

[Module](README.md) · [Source at line 58](../../../src/renderer/companions.js#L58)

Coordinates <code>cancelAnimationFrame</code>, <code>clearTimeout</code>, <code>active.classList.remove</code>, <code>active.style.removeProperty</code>.

**Inputs** No explicit parameters.

**Calls** <code>cancelAnimationFrame</code>, <code>clearTimeout</code>, <code>active.classList.remove</code>, <code>active.style.removeProperty</code>

**Assignments** <code>frame</code>, <code>hoverTarget</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function clear(){cancelAnimationFrame(frame);frame=0;clearTimeout(settle);clearTimeout(timer);hoverTarget=null;if(active){active.classList.remove('attending','signal','settled');active.style.removeProperty('--dx');active.style.removeProperty('--dy');active.style.removeProperty('--angle')}}
~~~
