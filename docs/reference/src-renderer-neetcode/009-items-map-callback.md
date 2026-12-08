# items.map callback

[Module](README.md) · [Source at line 16](../../../src/renderer/neetcode.js#L16)

Callback supplied to items.map inside categories.filter(c=>!category||category===c).map callback.

**Inputs** <code>p</code>

**Enclosing function** <code>categories.filter(c=&gt;!category&#124;&#124;category===c).map callback</code>

**Calls** <code>address</code>, <code>escape</code>, <code>p.title.toLowerCase</code>, <code>button</code>, <code>JSON.stringify</code>

**Return expressions** <code>'&lt;div class="nc-row" data-title="'+escape(p.title.toLowerCase())+'"&gt;&lt;label&gt;&lt;input type="checkbox" data-act="nc-done" da…</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
p=>{
      const url=address(p);
      return '<div class="nc-row" data-title="'+escape(p.title.toLowerCase())+'"><label><input type="checkbox" data-act="nc-done" data-arg="'+url+'" '+(state.reviewed[url]?'checked':'')+'><span>'+escape(p.title)+'</span></label><span class="nc-level">'+escape(p.difficulty)+'</span><small>'+p.approaches+' approaches</small>'+button('Practice','open-problem',JSON.stringify([url,p.title]))+'</div>';
    }
~~~
