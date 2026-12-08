# accuracyView

[Module](README.md) · [Source at line 41](../../../src/renderer/neetcode.js#L41)

Present recorded test results, sample inputs and expected versus actual outputs.

**Inputs** <code>escape</code>

**Calls** <code>Object.entries(evidence).map(([slug,methods])=&gt;{</code>, <code>Object.entries(evidence).map</code>, <code>Object.entries</code>

**Return expressions** <code>'&lt;section class="panel"&gt;&lt;h2&gt;What was tested?&lt;/h2&gt;&lt;p&gt;This page shows tests run when the release was built. For Binary Se…</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
function accuracyView(escape){
  const sections=Object.entries(evidence).map(([slug,methods])=>{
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
  }).join('');
  return '<section class="panel"><h2>What was tested?</h2><p>This page shows tests run when the release was built. For Binary Search, a linear scan independently found the expected index for each input. Each Java and C++ implementation received the same inputs, including missing targets and negative numbers.</p><p>Coverage is currently 1 of 150 NeetCode problems. Generated drafts have separate verification status.</p></section>'+sections;
}
~~~
