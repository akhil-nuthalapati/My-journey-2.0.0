# r.rows.map callback

[Module](README.md) · [Source at line 46](../../../src/renderer/playground.js#L46)

Callback supplied to r.rows.map inside result.results.map callback.

**Inputs** <code>row</code>

**Enclosing function** <code>result.results.map callback</code>

**Calls** <code>row.map(v=&gt;'&lt;td&gt;'+escape(v===null?"NULL":v)+'&lt;/td&gt;').join</code>, <code>row.map</code>

**Return expressions** <code>'&lt;tr&gt;'+row.map(v=&gt;'&lt;td&gt;'+escape(v===null?"NULL":v)+'&lt;/td&gt;').join("")+'&lt;/tr&gt;'</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
row=>'<tr>'+row.map(v=>'<td>'+escape(v===null?"NULL":v)+'</td>').join("")+'</tr>'
~~~
