# row.map callback

[Module](README.md) · [Source at line 46](../../../src/renderer/playground.js#L46)

Callback supplied to row.map inside r.rows.map callback.

**Inputs** <code>v</code>

**Enclosing function** <code>r.rows.map callback</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;td&gt;'+escape(v===null?"NULL":v)+'&lt;/td&gt;'</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
v=>'<td>'+escape(v===null?"NULL":v)+'</td>'
~~~
