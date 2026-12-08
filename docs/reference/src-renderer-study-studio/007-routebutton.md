# routeButton

[Module](README.md) · [Source at line 15](../../../src/renderer/study-studio.js#L15)

Produces <code>'&lt;button data-route="'+escape(route)+'"&gt;'+escape(title)+'&lt;/button&gt;'</code> inside draw.

**Inputs** <code>title</code>, <code>route</code>

**Enclosing function** <code>draw</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;button data-route="'+escape(route)+'"&gt;'+escape(title)+'&lt;/button&gt;'</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
(title,route)=>'<button data-route="'+escape(route)+'">'+escape(title)+'</button>'
~~~
