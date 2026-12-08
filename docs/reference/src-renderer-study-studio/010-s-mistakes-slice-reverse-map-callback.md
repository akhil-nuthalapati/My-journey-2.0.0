# s.mistakes.slice().reverse().map callback

[Module](README.md) · [Source at line 20](../../../src/renderer/study-studio.js#L20)

Callback supplied to s.mistakes.slice().reverse().map inside draw.

**Inputs** <code>m</code>

**Enclosing function** <code>draw</code>

**Calls** <code>escape</code>, <code>routeButton</code>

**Return expressions** <code>'&lt;section&gt;&lt;h3&gt;'+escape(m.tag)+'&lt;/h3&gt;'+routeButton(m.title,m.route)+'&lt;p&gt;'+escape(m.text)+'&lt;/p&gt;&lt;/section&gt;'</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
m=>'<section><h3>'+escape(m.tag)+'</h3>'+routeButton(m.title,m.route)+'<p>'+escape(m.text)+'</p></section>'
~~~
