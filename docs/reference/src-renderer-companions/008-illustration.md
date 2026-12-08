# illustration

[Module](README.md) · [Source at line 32](../../../src/renderer/companions.js#L32)

Produces <code>'&lt;svg class="habitat" viewBox="0 0 164 80" data-behavior="'+behavior+'" data-cue="'+cue+'"&gt;&lt;g class="setting"&gt;'+back+'&lt;…</code>.

**Inputs** <code>key</code>, <code>shape</code>, <code>art</code>

**Calls** <code>eventArt</code>

**Return expressions** <code>'&lt;svg class="habitat" viewBox="0 0 164 80" data-behavior="'+behavior+'" data-cue="'+cue+'"&gt;&lt;g class="setting"&gt;'+back+'&lt;…</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
function illustration(key,shape,art){
 const [back,motif,detail,behavior,cue]=key==='Logical reasoning'?prism:scenes[shape];
 const pos={steam:[55,4],ninja:[52,24],ship:[91,26],devil:[30,3]}[shape]||[54,10];
 const detailPos={ninja:[pos[0],pos[1]],steam:[61,8],scale:[37,30],gear:[74,49],ticket:[73,47],ship:[50,37],bolt:[75,45],pulse:[60,29],devil:[79,39]}[shape]||[67,26];
 return '<svg class="habitat" viewBox="0 0 164 80" data-behavior="'+behavior+'" data-cue="'+cue+'"><g class="setting">'+back+'</g><g transform="translate('+pos+')"><g class="resident"><svg width="49" height="44" viewBox="0 0 56 48" fill="currentColor">'+art[motif]+'</svg></g></g><g transform="translate('+detailPos+')"><g class="sensor">'+detail+'</g></g><g class="eventmark">'+eventArt(cue)+'</g></svg>'
}
~~~
