# ["sparse","balanced","full"].map callback

[Module](README.md) · [Source at line 53](../../../src/renderer/worlds.js#L53)

Callback supplied to ["sparse","balanced","full"].map inside themeSettings.

**Inputs** <code>k</code>

**Enclosing function** <code>themeSettings</code>

**Return expressions** <code>'&lt;option '+((p.sceneDensity&amp;#124;&amp;#124;"full")===k?"selected":"")+'&gt;'+k+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
k=>'<option '+((p.sceneDensity||"full")===k?"selected":"")+'>'+k+'</option>'
~~~
