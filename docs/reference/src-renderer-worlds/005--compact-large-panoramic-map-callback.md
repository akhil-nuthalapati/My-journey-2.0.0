# ['compact','large','panoramic'].map callback

[Module](README.md) · [Source at line 53](../../../src/renderer/worlds.js#L53)

Callback supplied to ['compact','large','panoramic'].map inside themeSettings.

**Inputs** <code>k</code>

**Enclosing function** <code>themeSettings</code>

**Return expressions** <code>'&lt;option value="'+k+'" '+((p.sceneSize&amp;#124;&amp;#124;'large')===k?'selected':'')+'&gt;'+k+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
k=>'<option value="'+k+'" '+((p.sceneSize||'large')===k?'selected':'')+'>'+k+'</option>'
~~~
