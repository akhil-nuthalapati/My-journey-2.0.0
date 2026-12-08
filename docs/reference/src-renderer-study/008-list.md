# list

[Module](README.md) · [Source at line 73](../../../src/renderer/study.js#L73)

Produces <code>"&lt;ul&gt;" + values.map((v) =&gt; "&lt;li&gt;" + escape(v) + "&lt;/li&gt;").join("") + "&lt;/ul&gt;"</code> inside studyView.

**Inputs** <code>values</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>values.map((v) =&gt; "&lt;li&gt;" + escape(v) + "&lt;/li&gt;").join</code>, <code>values.map</code>

**Return expressions** <code>"&lt;ul&gt;" + values.map((v) =&gt; "&lt;li&gt;" + escape(v) + "&lt;/li&gt;").join("") + "&lt;/ul&gt;"</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(values) =>
    "<ul>" + values.map((v) => "<li>" + escape(v) + "</li>").join("") + "</ul>"
~~~
