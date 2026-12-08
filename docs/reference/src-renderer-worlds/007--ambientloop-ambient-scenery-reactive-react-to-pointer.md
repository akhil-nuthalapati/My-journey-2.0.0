# [['ambientLoop','Ambient scenery'],['reactive','React to pointer and keyboard focus']].map callback

[Module](README.md) · [Source at line 53](../../../src/renderer/worlds.js#L53)

Callback supplied to [['ambientLoop','Ambient scenery'],['reactive','React to pointer and … inside themeSettings.

**Inputs** <code>[id,label]</code>

**Enclosing function** <code>themeSettings</code>

**Return expressions** <code>'&lt;label class="check"&gt;&lt;input type="checkbox" id="'+id+'" '+(p[id]!==false?'checked':'')+'&gt;'+label+'&lt;/label&gt;'</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
([id,label])=>'<label class="check"><input type="checkbox" id="'+id+'" '+(p[id]!==false?'checked':'')+'>'+label+'</label>'
~~~
