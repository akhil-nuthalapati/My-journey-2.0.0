# Object.entries(s.mastery).map callback

[Module](README.md) · [Source at line 26](../../../src/renderer/study-studio.js#L26)

Callback supplied to Object.entries(s.mastery).map inside draw.

**Inputs** <code>[route,r]</code>

**Enclosing function** <code>draw</code>

**Calls** <code>routeButton</code>, <code>escape</code>

**Return expressions** <code>'&lt;div class="row"&gt;'+routeButton(r.title,route)+'&lt;span&gt;'+escape(r.level)+'&lt;/span&gt;&lt;/div&gt;'</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
([route,r])=>'<div class="row">'+routeButton(r.title,route)+'<span>'+escape(r.level)+'</span></div>'
~~~
