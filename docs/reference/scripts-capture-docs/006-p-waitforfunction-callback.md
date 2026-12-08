# p.waitForFunction callback

[Module](README.md) · [Source at line 39](../../../scripts/capture-docs.cjs#L39)

Callback supplied to p.waitForFunction inside capture.

**Inputs** No explicit parameters.

**Enclosing function** <code>capture</code>

**Calls** <code>document.querySelector</code>, <code>/qwen/.test</code>

**Return expressions** <code>document.querySelector("[data-stop]").disabled &amp;&amp; /qwen/.test(document.querySelector(".tutor-pane [role=status]").textC…</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
()=>document.querySelector("[data-stop]").disabled && /qwen/.test(document.querySelector(".tutor-pane [role=status]").textContent)
~~~
