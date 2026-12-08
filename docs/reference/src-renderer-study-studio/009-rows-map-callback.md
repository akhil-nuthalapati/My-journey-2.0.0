# rows.map callback

[Module](README.md) · [Source at line 18](../../../src/renderer/study-studio.js#L18)

Callback supplied to rows.map inside draw.

**Inputs** <code>[url,r]</code>

**Enclosing function** <code>draw</code>

**Calls** <code>routeButton</code>, <code>problemRoute</code>, <code>escape</code>

**Return expressions** <code>'&lt;div class="row"&gt;'+routeButton(r.title,problemRoute(url,r.title,"My attempt"))+'&lt;span&gt;'+escape(r.rating)+' · '+(r.due&lt;…</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
([url,r])=>'<div class="row">'+routeButton(r.title,problemRoute(url,r.title,"My attempt"))+'<span>'+escape(r.rating)+' · '+(r.due<=today?'Due now':'Due '+escape(r.due))+'</span></div>'
~~~
