# Object.keys(worlds).map callback

[Module](README.md) · [Source at line 51](../../../src/renderer/worlds.js#L51)

Callback supplied to Object.keys(worlds).map inside themeSettings.

**Inputs** <code>key</code>

**Enclosing function** <code>themeSettings</code>

**Return expressions** <code>'&lt;option '+(p.defaultTheme===key&amp;#124;&amp;#124;(!p.defaultTheme&amp;&amp;key==='Journey')?'selected':'')+' value="'+key+'"&gt;'+key+'…</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
key=>'<option '+(p.defaultTheme===key||(!p.defaultTheme&&key==='Journey')?'selected':'')+' value="'+key+'">'+key+' · '+worlds[key][0]+'</option>'
~~~
