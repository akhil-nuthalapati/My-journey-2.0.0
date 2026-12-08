# [['follow','Follow subject · resume last theme'],['start','Follow subject · start with default'],['fixed','Always use default theme']].map callback

[Module](README.md) · [Source at line 53](../../../src/renderer/worlds.js#L53)

Callback supplied to [['follow','Follow subject · resume last theme'],['start','Follow sub… inside themeSettings.

**Inputs** <code>[k,t]</code>

**Enclosing function** <code>themeSettings</code>

**Return expressions** <code>'&lt;option value="'+k+'" '+((p.themeMode&amp;#124;&amp;#124;'follow')===k?'selected':'')+'&gt;'+t+'&lt;/option&gt;'</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
([k,t])=>'<option value="'+k+'" '+((p.themeMode||'follow')===k?'selected':'')+'>'+t+'</option>'
~~~
