# languageBlock

[Module](README.md) · [Source at line 12](../../../src/renderer/solution-page.js#L12)

Render one language implementation with its applicable release-test evidence.

**Inputs** <code>m</code>, <code>set</code>

**Enclosing function** <code>showSolution</code>

**Calls** <code>escape</code>, <code>button</code>

**Return expressions** <code>"&lt;small&gt;"+escape(label)+"&lt;/small&gt;"+(run?" "+button("View test evidence","nav","Accuracy lab"):"")+"&lt;pre&gt;&lt;code&gt;"+escape(…</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
function languageBlock(m,set){
    const run=set===data.collection && evidence[slug]?.[m.name]?.[language];
    const label=run?run.passed+"/"+run.total+" checks passed":set===data.draft?"Generated draft · untested":"Reference · untested in this release";
    return "<small>"+escape(label)+"</small>"+(run?" "+button("View test evidence","nav","Accuracy lab"):"")+"<pre><code>"+escape(m[language])+"</code></pre>";
  }
~~~
