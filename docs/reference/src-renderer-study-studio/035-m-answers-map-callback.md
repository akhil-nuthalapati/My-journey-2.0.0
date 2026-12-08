# m.answers.map callback

[Module](README.md) · [Source at line 65](../../../src/renderer/study-studio.js#L65)

Callback supplied to m.answers.map inside draw.

**Inputs** <code>a</code>, <code>i</code>

**Enclosing function** <code>draw</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;h4&gt;'+escape(i?ex[4]:ex[2])+'&lt;/h4&gt;&lt;p&gt;'+escape(a)+'&lt;/p&gt;'</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
(a,i)=>'<h4>'+escape(i?ex[4]:ex[2])+'</h4><p>'+escape(a)+'</p>'
~~~
