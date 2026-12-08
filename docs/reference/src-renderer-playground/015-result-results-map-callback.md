# result.results.map callback

[Module](README.md) · [Source at line 46](../../../src/renderer/playground.js#L46)

Callback supplied to result.results.map inside run.

**Inputs** <code>r</code>

**Enclosing function** <code>run</code>

**Calls** <code>r.columns.map(c=&gt;'&lt;th&gt;'+escape(c)+'&lt;/th&gt;').join</code>, <code>r.columns.map</code>, <code>r.rows.map(row=&gt;'&lt;tr&gt;'+row.map(v=&gt;'&lt;td&gt;'+escape(v===null?"NULL":v)+'&lt;/td&gt;'…</code>, <code>r.rows.map</code>

**Return expressions** <code>'&lt;p&gt;'+r.count+' rows&lt;/p&gt;&lt;div class="grid-scroll"&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;'+r.columns.map(c=&gt;'&lt;th&gt;'+escape(c)+'&lt;/th&gt;').join(""…</code>

[See this feature in the running application](../../images/sql.png)

## Implementation

~~~javascript
r=>'<p>'+r.count+' rows</p><div class="grid-scroll"><table><thead><tr>'+r.columns.map(c=>'<th>'+escape(c)+'</th>').join("")+'</tr></thead><tbody>'+r.rows.map(row=>'<tr>'+row.map(v=>'<td>'+escape(v===null?"NULL":v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'
~~~
