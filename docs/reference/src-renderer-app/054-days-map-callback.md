# days .map callback

[Module](README.md) · [Source at line 309](../../../src/renderer/app.js#L309)

Callback supplied to days
          .map inside progress.

**Inputs** <code>d</code>

**Enclosing function** <code>progress</code>

**Calls** <code>minutes</code>, <code>Math.max</code>, <code>d.slice</code>

**Return expressions** <code>'&lt;div class="bar"&gt;' + minutes(d) + '&lt;i style="height:' + Math.max(2, (minutes(d) * 90) / max) + 'px"&gt;&lt;/i&gt;' + d.slice(5)…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(d) =>
              '<div class="bar">' +
              minutes(d) +
              '<i style="height:' +
              Math.max(2, (minutes(d) * 90) / max) +
              'px"></i>' +
              d.slice(5) +
              "</div>"
~~~
