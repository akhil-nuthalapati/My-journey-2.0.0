# dsa .map callback

[Module](README.md) · [Source at line 641](../../../src/renderer/app.js#L641)

Callback supplied to dsa
  .map.

**Inputs** <code>s</code>

**Calls** <code>escape</code>

**Return expressions** <code>"&lt;option&gt;" + escape(s.name) + "&lt;/option&gt;"</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(s) => "<option>" + escape(s.name) + "</option>"
~~~
