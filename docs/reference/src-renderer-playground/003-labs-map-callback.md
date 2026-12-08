# labs.map callback

[Module](README.md) · [Source at line 20](../../../src/renderer/playground.js#L20)

Callback supplied to labs.map inside draw.

**Inputs** <code>l</code>, <code>i</code>

**Enclosing function** <code>draw</code>

**Return expressions** <code>'&lt;option value="'+i+'"&gt;'+l.name+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
(l,i)=>'<option value="'+i+'">'+l.name+'</option>'
~~~
