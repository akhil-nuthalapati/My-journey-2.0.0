# child.on(close) callback

[Module](README.md) · [Source at line 18](../../../src/main/code-runner.cjs#L18)

Callback supplied to child.on for close inside inline callback.

**Inputs** <code>code</code>

**Enclosing function** <code>inline callback</code>

**Calls** <code>clearTimeout</code>, <code>Buffer.concat(chunks).toString().trim</code>, <code>Buffer.concat(chunks).toString</code>, <code>Buffer.concat</code>, <code>reject</code>, <code>Error</code>, <code>resolve</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
code=>{clearTimeout(timer);const output=Buffer.concat(chunks).toString().trim();if(failure||code!==0)reject(Error(failure||output||"Execution failed."));else resolve(output);}
~~~
