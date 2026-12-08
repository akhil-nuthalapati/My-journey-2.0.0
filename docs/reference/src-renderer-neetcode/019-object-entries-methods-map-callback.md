# Object.entries(methods).map callback

[Module](README.md) · [Source at line 45](../../../src/renderer/neetcode.js#L45)

Callback supplied to Object.entries(methods).map inside Object.entries(evidence).map callback.

**Inputs** <code>[name,langs]</code>

**Enclosing function** <code>Object.entries(evidence).map callback</code>

**Calls** <code>Object.entries(langs).map(([lang,r])=&gt;{</code>, <code>Object.entries(langs).map</code>, <code>Object.entries</code>, <code>escape</code>

**Return expressions** <code>'&lt;details class="lab-method"&gt;&lt;summary&gt;'+escape(name)+'&lt;/summary&gt;&lt;div class="lab-results"&gt;'+results+'&lt;/div&gt;&lt;/details&gt;'</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
([name,langs])=>{
      const results=Object.entries(langs).map(([lang,r])=>{
        const c=r.failure||r.sample;
        return '<section><h4>'+ (lang==='cpp'?'C++':'Java')+'</h4><strong>'+r.passed+' / '+r.total+' checks passed</strong><p>'+ (r.failure?'Failing example':'Example tested')+'</p><dl><dt>Sorted input</dt><dd>['+escape(c.nums.join(', '))+']</dd><dt>Find</dt><dd>'+escape(String(c.target))+'</dd><dt>Expected index</dt><dd>'+escape(String(c.expected))+'</dd><dt>Returned index</dt><dd>'+escape(String(c.actual))+'</dd></dl></section>';
      }).join('');
      return '<details class="lab-method"><summary>'+escape(name)+'</summary><div class="lab-results">'+results+'</div></details>';
    }
~~~
