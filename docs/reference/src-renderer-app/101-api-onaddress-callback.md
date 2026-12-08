# api.onAddress callback

[Module](README.md) · [Source at line 670](../../../src/renderer/app.js#L670)

Callback supplied to api.onAddress.

**Inputs** <code>url</code>

**Calls** <code>$</code>

**Assignments** <code>$("#platform-origin").textContent</code>, <code>webURL</code>, <code>$("#url").value</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(url) => {
  if ($("#platform-frame")) {
    $("#platform-origin").textContent =
      platformName + " · " + new URL(url).hostname;
    return;
  }
  webURL = url;
  if ($("#url")) $("#url").value = url;
}
~~~
