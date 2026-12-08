# values.map callback

[Module](README.md) · [Source at line 74](../../../src/renderer/study.js#L74)

Callback supplied to values.map inside list.

**Inputs** <code>v</code>

**Enclosing function** <code>list</code>

**Calls** <code>escape</code>

**Return expressions** <code>"&lt;li&gt;" + escape(v) + "&lt;/li&gt;"</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(v) => "<li>" + escape(v) + "</li>"
~~~
