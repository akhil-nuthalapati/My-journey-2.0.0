# Object.entries(langs).map callback

[Module](README.md) · [Source at line 46](../../../src/renderer/neetcode.js#L46)

Callback supplied to Object.entries(langs).map inside Object.entries(methods).map callback.

**Inputs** <code>[lang,r]</code>

**Enclosing function** <code>Object.entries(methods).map callback</code>

**Calls** <code>escape</code>, <code>c.nums.join</code>, <code>String</code>

**Return expressions** <code>'&lt;section&gt;&lt;h4&gt;'+ (lang==='cpp'?'C++':'Java')+'&lt;/h4&gt;&lt;strong&gt;'+r.passed+' / '+r.total+' checks passed&lt;/strong&gt;&lt;p&gt;'+ (r.fa…</code>

[See this feature in the running application](../../images/catalog.png)

## Implementation

~~~javascript
([lang,r])=>{
        const c=r.failure||r.sample;
        return '<section><h4>'+ (lang==='cpp'?'C++':'Java')+'</h4><strong>'+r.passed+' / '+r.total+' checks passed</strong><p>'+ (r.failure?'Failing example':'Example tested')+'</p><dl><dt>Sorted input</dt><dd>['+escape(c.nums.join(', '))+']</dd><dt>Find</dt><dd>'+escape(String(c.target))+'</dd><dt>Expected index</dt><dd>'+escape(String(c.expected))+'</dd><dt>Returned index</dt><dd>'+escape(String(c.actual))+'</dd></dl></section>';
      }
~~~
