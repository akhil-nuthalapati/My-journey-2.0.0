# exercises.map callback

[Module](README.md) · [Source at line 55](../../../src/renderer/study-studio.js#L55)

Callback supplied to exercises.map inside draw.

**Inputs** <code>x</code>, <code>i</code>

**Enclosing function** <code>draw</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;option value="'+i+'"&gt;'+escape(x[0])+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
(x,i)=>'<option value="'+i+'">'+escape(x[0])+'</option>'
~~~
