# sectionNav

[Module](README.md) · [Source at line 72](../../../src/renderer/app.js#L72)

Generate the local navigation for a workspace section and mark its current tab.

**Inputs** <code>tabs</code>, <code>current</code>

**Calls** <code>tabs.map(([label,route])=&gt;button(label,"nav",route,route===current?"active…</code>, <code>tabs.map</code>

**Return expressions** <code>'&lt;div class="section-nav"&gt;'+tabs.map(([label,route])=&gt;button(label,"nav",route,route===current?"active":"")).join("")+'…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function sectionNav(tabs,current){
  return '<div class="section-nav">'+tabs.map(([label,route])=>button(label,"nav",route,route===current?"active":"")).join("")+'</div>';
}
~~~
