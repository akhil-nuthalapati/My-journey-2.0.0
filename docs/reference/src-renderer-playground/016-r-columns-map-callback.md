# r.columns.map callback

[Module](README.md) · [Source at line 46](../../../src/renderer/playground.js#L46)

Callback supplied to r.columns.map inside result.results.map callback.

**Inputs** <code>c</code>

**Enclosing function** <code>result.results.map callback</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;th&gt;'+escape(c)+'&lt;/th&gt;'</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
c=>'<th>'+escape(c)+'</th>'
~~~
