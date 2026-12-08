# themeSettings

[Module](README.md) · [Source at line 50](../../../src/renderer/worlds.js#L50)

Build the Settings controls and preview for the subject appearance system.

**Inputs** <code>p</code>

**Calls** <code>Object.keys(worlds).map(key=&gt;'&lt;option '+(p.defaultTheme===key&#124;&#124;(!p.default…</code>, <code>Object.keys(worlds).map</code>, <code>Object.keys</code>, <code>["sparse","balanced","full"].map(k=&gt;'&lt;option '+((p.sceneDensity&#124;&#124;"full")==…</code>, <code>["sparse","balanced","full"].map</code>, <code>['compact','large','panoramic'].map(k=&gt;'&lt;option value="'+k+'" '+((p.sceneS…</code>, <code>['compact','large','panoramic'].map</code>, <code>[['follow','Follow subject · resume last theme'],['start','Follow subject …</code>, <code>[['ambientLoop','Ambient scenery'],['reactive','React to pointer and keybo…</code>

**Return expressions** <code>'&lt;div class="panel" style="background:'+base+';color:'+ink+'"&gt;&lt;strong&gt;'+mark+' '+preview+'&lt;/strong&gt;&lt;p&gt;Default theme pre…</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
function themeSettings(p){
 const options=Object.keys(worlds).map(key=>'<option '+(p.defaultTheme===key||(!p.defaultTheme&&key==='Journey')?'selected':'')+' value="'+key+'">'+key+' · '+worlds[key][0]+'</option>').join('');
 const [preview, mark, base, ink]=worlds[p.defaultTheme]||worlds.Journey;
 return '<div class="panel" style="background:'+base+';color:'+ink+'"><strong>'+mark+' '+preview+'</strong><p>Default theme preview</p></div><label><input type="checkbox" id="readingPreset" '+(p.readingPreset?'checked':'')+'>Pause motion while reading lessons and solutions</label><h3>Appearance</h3><label>Scene density<select id="sceneDensity">'+["sparse","balanced","full"].map(k=>'<option '+((p.sceneDensity||"full")===k?"selected":"")+'>'+k+'</option>').join("")+'</select></label><label>Scene scale<select id="sceneSize">'+['compact','large','panoramic'].map(k=>'<option value="'+k+'" '+((p.sceneSize||'large')===k?'selected':'')+'>'+k+'</option>').join('')+'</select></label><label>Theme behavior<select id="themeMode">'+[['follow','Follow subject · resume last theme'],['start','Follow subject · start with default'],['fixed','Always use default theme']].map(([k,t])=>'<option value="'+k+'" '+((p.themeMode||'follow')===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Default theme<select id="defaultTheme">'+options+'</select></label><label class="check"><input id="scenes" type="checkbox" '+(p.scenes!==false?'checked':'')+'>Show subject illustration</label>'+[['ambientLoop','Ambient scenery'],['reactive','React to pointer and keyboard focus']].map(([id,label])=>'<label class="check"><input type="checkbox" id="'+id+'" '+(p[id]!==false?'checked':'')+'>'+label+'</label>').join('')
}
~~~
