# Object.entries(state.problemWork).filter(([u,r])=>r.attempt&#124;&#124;r.read&#124;&#124;state.reviewed[u]).map callback

[Module](README.md) · [Source at line 499](../../../src/renderer/app.js#L499)

Callback supplied to Object.entries(state.problemWork).filter(([u,r])=>r.attempt||r.read||… inside render.

**Inputs** <code>[u,r]</code>

**Enclosing function** <code>render</code>

**Calls** <code>button</code>, <code>problemRoute</code>, <code>[r.attempt?"Attempt saved":"",r.read?"Read solution":"",state.reviewed[u]?…</code>

**Return expressions** <code>'&lt;div class="row"&gt;'+button(r.title,"nav",problemRoute(u,r.title))+'&lt;small&gt;'+[r.attempt?"Attempt saved":"",r.read?"Read …</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([u,r])=>'<div class="row">'+button(r.title,"nav",problemRoute(u,r.title))+'<small>'+[r.attempt?"Attempt saved":"",r.read?"Read solution":"",state.reviewed[u]?"Solved":""].filter(Boolean).join(" · ")+"</small></div>"
~~~
