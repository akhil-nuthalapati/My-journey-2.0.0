# Object.entries(evidence).map callback

[Module](README.md) · [Source at line 42](../../../src/renderer/neetcode.js#L42)

Callback supplied to Object.entries(evidence).map inside accuracyView.

**Inputs** <code>[slug,methods]</code>

**Enclosing function** <code>accuracyView</code>

**Calls** <code>Object.values(methods).flatMap</code>, <code>Object.values</code>, <code>runs.reduce</code>, <code>Object.entries(methods).map(([name,langs])=&gt;{</code>, <code>Object.entries(methods).map</code>, <code>Object.entries</code>, <code>escape</code>, <code>slug.replaceAll('-',' ').replace</code>, <code>slug.replaceAll</code>, <code>Object.keys</code>

**Return expressions** <code>'&lt;section class="panel"&gt;&lt;h2&gt;'+escape(slug.replaceAll('-',' ').replace(/^./,s=&gt;s.toUpperCase()))+'&lt;/h2&gt;&lt;p&gt;&lt;strong&gt;'+pass…</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
([slug,methods])=>{
    const runs=Object.values(methods).flatMap(Object.values);
    const passed=runs.reduce((n,r)=>n+r.passed,0),total=runs.reduce((n,r)=>n+r.total,0);
    const details=Object.entries(methods).map(([name,langs])=>{
      const results=Object.entries(langs).map(([lang,r])=>{
        const c=r.failure||r.sample;
        return '<section><h4>'+ (lang==='cpp'?'C++':'Java')+'</h4><strong>'+r.passed+' / '+r.total+' checks passed</strong><p>'+ (r.failure?'Failing example':'Example tested')+'</p><dl><dt>Sorted input</dt><dd>['+escape(c.nums.join(', '))+']</dd><dt>Find</dt><dd>'+escape(String(c.target))+'</dd><dt>Expected index</dt><dd>'+escape(String(c.expected))+'</dd><dt>Returned index</dt><dd>'+escape(String(c.actual))+'</dd></dl></section>';
      }).join('');
      return '<details class="lab-method"><summary>'+escape(name)+'</summary><div class="lab-results">'+results+'</div></details>';
    }).join('');
    return '<section class="panel"><h2>'+escape(slug.replaceAll('-',' ').replace(/^./,s=>s.toUpperCase()))+'</h2><p><strong>'+passed+' of '+total+' checks passed</strong> across '+Object.keys(methods).length+' approaches in Java and C++.</p>'+details+'</section>';
  }
~~~
