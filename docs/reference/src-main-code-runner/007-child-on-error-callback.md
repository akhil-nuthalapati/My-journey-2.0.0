# child.on(error) callback

[Module](README.md) · [Source at line 17](../../../src/main/code-runner.cjs#L17)

Callback supplied to child.on for error inside inline callback.

**Inputs** <code>e</code>

**Enclosing function** <code>inline callback</code>

**Calls** <code>clearTimeout</code>, <code>reject</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
e=>{clearTimeout(timer);reject(e);}
~~~
