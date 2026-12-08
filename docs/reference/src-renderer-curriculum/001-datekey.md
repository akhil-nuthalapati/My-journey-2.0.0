# dateKey

[Module](README.md) · [Source at line 81](../../../src/renderer/curriculum.js#L81)

Produces <code>[ d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0"), ].join("-")</code>.

**Inputs** <code>d</code>

**Calls** <code>[</code>, <code>d.getFullYear</code>, <code>String(d.getMonth() + 1).padStart</code>, <code>String</code>, <code>d.getMonth</code>, <code>String(d.getDate()).padStart</code>, <code>d.getDate</code>

**Return expressions** <code>[ d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0"), ].join("-")</code>

[See this feature in the running application](../../images/roadmap.png)

## Implementation

~~~javascript
(d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-")
~~~
