# handle(platformLoad) callback

[Module](README.md) · [Source at line 150](../../../src/main/desktop.cjs#L150)

Load the platform URL into its isolated external view.

**Inputs** <code>url</code>

**Calls** <code>loadPage</code>

**Return expressions** <code>loadPage(url, null, "platform")</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(url) => loadPage(url, null, "platform")
~~~
