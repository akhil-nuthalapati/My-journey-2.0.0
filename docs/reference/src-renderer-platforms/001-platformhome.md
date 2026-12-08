# platformHome

[Module](README.md) · [Source at line 6](../../../src/renderer/platforms.js#L6)

Produces <code>'&lt;div class="platform-grid"&gt;'+Object.keys(platforms).map(p=&gt;button(p,"platform",p)).join('')+'&lt;/div&gt;&lt;section class="pan…</code>.

**Inputs** <code>button</code>

**Calls** <code>Object.keys(platforms).map(p=&gt;button(p,"platform",p)).join</code>, <code>Object.keys(platforms).map</code>, <code>Object.keys</code>

**Return expressions** <code>'&lt;div class="platform-grid"&gt;'+Object.keys(platforms).map(p=&gt;button(p,"platform",p)).join('')+'&lt;/div&gt;&lt;section class="pan…</code>

[See this feature in the running application](../../images/platforms.png)

## Implementation

~~~javascript
function platformHome(button){
 return '<div class="platform-grid">'+Object.keys(platforms).map(p=>button(p,"platform",p)).join('')+'</div><section class="panel"><h2>Live lookup</h2><form id="lookup"><label>Provider<select name="provider"><option>LeetCode</option><option>GitHub</option></select></label><label>Problem slug or repository search<input name="query" required maxlength="120" placeholder="two-sum or java interview"></label><button>Search</button></form><div id="lookup-results" role="status"></div></section>'
}
~~~
