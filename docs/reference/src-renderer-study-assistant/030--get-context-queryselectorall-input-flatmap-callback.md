# [...get("context").querySelectorAll("input")].flatMap callback

[Module](README.md) · [Source at line 76](../../../src/renderer/study-assistant.js#L76)

Callback supplied to [...get("context").querySelectorAll("input")].flatMap inside get("send").onclick.

**Inputs** <code>x</code>, <code>i</code>

**Enclosing function** <code>get("send").onclick</code>

**Return expressions** <code>x.checked?[sources[i]]:[]</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
(x,i)=>x.checked?[sources[i]]:[]
~~~
