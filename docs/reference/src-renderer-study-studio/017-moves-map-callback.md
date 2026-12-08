# moves.map callback

[Module](README.md) · [Source at line 34](../../../src/renderer/study-studio.js#L34)

Callback supplied to moves.map inside q("[data-preview]").onclick.

**Inputs** <code>m</code>

**Enclosing function** <code>q("[data-preview]").onclick</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;p&gt;'+escape(m.title)+' · '+m.from+' → '+m.to+(m.from&lt;"2027-05-06" &amp;&amp; m.to&gt;="2027-05-06"?" · crosses the five-month che…</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
m=>'<p>'+escape(m.title)+' · '+m.from+' → '+m.to+(m.from<"2027-05-06" && m.to>="2027-05-06"?" · crosses the five-month checkpoint":"")+'</p>'
~~~
