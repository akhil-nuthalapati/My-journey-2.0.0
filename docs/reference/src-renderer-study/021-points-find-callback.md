# points.find callback

[Module](README.md) · [Source at line 170](../../../src/renderer/study.js#L170)

Callback supplied to points.find inside studyView.

**Inputs** <code>p</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>/avoid&#124;mistake&#124;incorrect&#124;fails? &#124;pitfall&#124;can multiply&#124;never &#124;leak&#124;beware&#124;d…</code>

**Return expressions** <code>p!==example&amp;&amp;/avoid&amp;#124;mistake&amp;#124;incorrect&amp;#124;fails? &amp;#124;pitfall&amp;#124;can multiply&amp;#124;never &amp;#124;leak&amp;#124;…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
p=>p!==example&&/avoid|mistake|incorrect|fails? |pitfall|can multiply|never |leak|beware|double.count/i.test(p)
~~~
