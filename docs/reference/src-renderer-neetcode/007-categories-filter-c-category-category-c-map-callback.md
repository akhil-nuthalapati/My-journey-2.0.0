# categories.filter(c=>!category&#124;&#124;category===c).map callback

[Module](README.md) · [Source at line 14](../../../src/renderer/neetcode.js#L14)

Callback supplied to categories.filter(c=>!category||category===c).map inside neetcodeView.

**Inputs** <code>c</code>

**Enclosing function** <code>neetcodeView</code>

**Calls** <code>problems.filter</code>, <code>items.map(p=&gt;{</code>, <code>items.map</code>, <code>escape</code>

**Return expressions** <code>'&lt;section class="panel nc-group"&gt;&lt;h2&gt;'+escape(c)+'&lt;/h2&gt;'+rows+'&lt;/section&gt;'</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
c=>{
    const items=problems.filter(p=>p.category===c);
    const rows=items.map(p=>{
      const url=address(p);
      return '<div class="nc-row" data-title="'+escape(p.title.toLowerCase())+'"><label><input type="checkbox" data-act="nc-done" data-arg="'+url+'" '+(state.reviewed[url]?'checked':'')+'><span>'+escape(p.title)+'</span></label><span class="nc-level">'+escape(p.difficulty)+'</span><small>'+p.approaches+' approaches</small>'+button('Practice','open-problem',JSON.stringify([url,p.title]))+'</div>';
    }).join('');
    return '<section class="panel nc-group"><h2>'+escape(c)+'</h2>'+rows+'</section>';
  }
~~~
