# cases.map callback

[Module](README.md) · [Source at line 32](../../../src/main/code-runner.cjs#L32)

Callback supplied to cases.map inside runCode.

**Inputs** <code>[a,t]</code>

**Enclosing function** <code>runCode</code>

**Calls** <code>a.join</code>

**Return expressions** <code>a.length+" "+t+"\n"+a.join(" ")</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
([a,t])=>a.length+" "+t+"\n"+a.join(" ")
~~~
