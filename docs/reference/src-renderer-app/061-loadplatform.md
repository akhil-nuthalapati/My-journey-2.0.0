# loadPlatform

[Module](README.md) · [Source at line 365](../../../src/renderer/app.js#L365)

Coordinates <code>$</code>, <code>api.platformLoad</code>, <code>api.browserAction</code>, <code>bounds</code>.

**Inputs** No explicit parameters.

**Calls** <code>$</code>, <code>api.platformLoad</code>, <code>api.browserAction</code>, <code>bounds</code>

**Assignments** <code>$("#platform-origin").textContent</code>, <code>frame.textContent</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async function loadPlatform() {
  const frame = $("#platform-frame"),
    request = ++platformRequest;
  $("#platform-origin").textContent =
    platformName + " · " + new URL(platformURL).hostname;
  frame.textContent = "Opening " + platformName + "…";
  try {
    await api.platformLoad(platformURL);
    if (frame.isConnected && request === platformRequest) {
      await api.browserAction("show", bounds());
      frame.textContent = "";
    }
  } catch (error) {
    if (frame.isConnected && request === platformRequest)
      frame.textContent =
        "Could not open " + platformName + ". " + error.message;
  }
}
~~~
