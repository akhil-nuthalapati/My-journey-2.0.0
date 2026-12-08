# kill

[Module](README.md) · [Source at line 13](../../../src/main/code-runner.cjs#L13)

Coordinates <code>child.kill</code> inside inline callback.

**Inputs** <code>reason</code>

**Enclosing function** <code>inline callback</code>

**Calls** <code>child.kill</code>

**Assignments** <code>failure</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
reason=>{failure=reason;child.kill();}
~~~
