# allowed

[Module](README.md) · [Source at line 89](../../../src/main/desktop.cjs#L89)

Restrict external browser navigation to HTTP or HTTPS URLs.

**Inputs** <code>url</code>

**Calls** <code>["https:", "http:"].includes</code>

**Return expressions** <code>["https:", "http:"].includes(new URL(url).protocol)</code>, <code>false</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
function allowed(url) {
  try {
    return ["https:", "http:"].includes(new URL(url).protocol);
  } catch {
    return false;
  }
}
~~~
