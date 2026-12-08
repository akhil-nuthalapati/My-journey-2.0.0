# tabs.map callback

[Module](README.md) · [Source at line 12](../../../src/renderer/study-studio.js#L12)

Callback supplied to tabs.map inside draw.

**Inputs** <code>t</code>

**Enclosing function** <code>draw</code>

**Return expressions** <code>'&lt;button data-tab="'+t+'" class="'+(section===t?"active":"")+'"&gt;'+t+'&lt;/button&gt;'</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
t=>'<button data-tab="'+t+'" class="'+(section===t?"active":"")+'">'+t+'</button>'
~~~
