# neetcodeView

[Module](README.md) · [Source at line 11](../../../src/renderer/neetcode.js#L11)

Produces <code>'&lt;section class="panel"&gt;&lt;p&gt;&lt;strong&gt;'+solved+' / 150 solved&lt;/strong&gt; · Java and C++&lt;/p&gt;&lt;progress aria-label="Problems so…</code>.

**Inputs** <code>state</code>, <code>button</code>, <code>escape</code>

**Calls** <code>problems.filter</code>, <code>categories.map(c=&gt;'&lt;option '+(c===category?'selected':'')+'&gt;'+escape(c)+'&lt;…</code>, <code>categories.map</code>, <code>categories.filter(c=&gt;!category&#124;&#124;category===c).map(c=&gt;{</code>, <code>categories.filter(c=&gt;!category&#124;&#124;category===c).map</code>, <code>categories.filter</code>, <code>["All","Solved","Unsolved"].map(s=&gt;'&lt;option '+(s===statusFilter?"selected"…</code>, <code>["All","Solved","Unsolved"].map</code>, <code>["All","Easy","Medium","Hard"].map(s=&gt;'&lt;option '+(s===level?"selected":"")…</code>, <code>["All","Easy","Medium","Hard"].map</code>, <code>escape</code>

**Return expressions** <code>'&lt;section class="panel"&gt;&lt;p&gt;&lt;strong&gt;'+solved+' / 150 solved&lt;/strong&gt; · Java and C++&lt;/p&gt;&lt;progress aria-label="Problems so…</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
function neetcodeView(state,button,escape){
  const solved=problems.filter(p=>state.reviewed[address(p)]).length;
  const options=categories.map(c=>'<option '+(c===category?'selected':'')+'>'+escape(c)+'</option>').join('');
  const groups=categories.filter(c=>!category||category===c).map(c=>{
    const items=problems.filter(p=>p.category===c);
    const rows=items.map(p=>{
      const url=address(p);
      return '<div class="nc-row" data-title="'+escape(p.title.toLowerCase())+'"><label><input type="checkbox" data-act="nc-done" data-arg="'+url+'" '+(state.reviewed[url]?'checked':'')+'><span>'+escape(p.title)+'</span></label><span class="nc-level">'+escape(p.difficulty)+'</span><small>'+p.approaches+' approaches</small>'+button('Practice','open-problem',JSON.stringify([url,p.title]))+'</div>';
    }).join('');
    return '<section class="panel nc-group"><h2>'+escape(c)+'</h2>'+rows+'</section>';
  }).join('');
  return '<section class="panel"><p><strong>'+solved+' / 150 solved</strong> · Java and C++</p><progress aria-label="Problems solved" max="150" value="'+solved+'"></progress><div class="nc-filters"><label>Category<select id="nc-category"><option value="">All categories</option>'+options+'</select></label><label>Progress<select id="nc-status">'+["All","Solved","Unsolved"].map(s=>'<option '+(s===statusFilter?"selected":"")+'>'+s+'</option>').join("")+'</select></label><label>Difficulty<select id="nc-level">'+["All","Easy","Medium","Hard"].map(s=>'<option '+(s===level?"selected":"")+'>'+s+'</option>').join("")+'</select></label><label>Find a problem<input type="search" id="nc-query" value="'+escape(query)+'"></label></div></section>'+groups+'<p id="nc-empty" hidden>No matching problems.</p>';
}
~~~
