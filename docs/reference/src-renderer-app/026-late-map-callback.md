# late.map callback

[Module](README.md) · [Source at line 103](../../../src/renderer/app.js#L103)

Callback supplied to late.map inside todayPage.

**Inputs** <code>t</code>

**Enclosing function** <code>todayPage</code>

**Calls** <code>escape</code>, <code>button</code>

**Return expressions** <code>'&lt;div class="row"&gt;&lt;span&gt;'+escape(t.title)+'&lt;/span&gt;'+button("Move to today · +"+t.min+" min","move-today",t.id)+'&lt;/div&gt;'</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
t=>'<div class="row"><span>'+escape(t.title)+'</span>'+button("Move to today · +"+t.min+" min","move-today",t.id)+'</div>'
~~~
