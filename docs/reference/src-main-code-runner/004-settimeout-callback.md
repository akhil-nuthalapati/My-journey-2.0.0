# setTimeout callback

[Module](README.md) · [Source at line 14](../../../src/main/code-runner.cjs#L14)

Callback supplied to setTimeout inside inline callback.

**Inputs** No explicit parameters.

**Enclosing function** <code>inline callback</code>

**Calls** <code>kill</code>

**Return expressions** <code>kill("Execution exceeded 30 seconds.")</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
()=>kill("Execution exceeded 30 seconds.")
~~~
