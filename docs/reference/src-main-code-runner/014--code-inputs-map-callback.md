# [code,...inputs].map callback

[Module](README.md) · [Source at line 36](../../../src/main/code-runner.cjs#L36)

Callback supplied to [code,...inputs].map inside runCode.

**Inputs** <code>s</code>

**Enclosing function** <code>runCode</code>

**Calls** <code>Buffer.from(s).toString</code>, <code>Buffer.from</code>

**Return expressions** <code>Buffer.from(s).toString("base64")</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
s=>Buffer.from(s).toString("base64")
~~~
