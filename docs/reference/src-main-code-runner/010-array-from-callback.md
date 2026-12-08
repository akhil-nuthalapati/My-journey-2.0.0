# Array.from callback

[Module](README.md) · [Source at line 30](../../../src/main/code-runner.cjs#L30)

Callback supplied to Array.from inside runCode.

**Inputs** <code>_</code>, <code>i</code>

**Enclosing function** <code>runCode</code>

**Calls** <code>Array.from</code>

**Return expressions** <code>[Array.from({length:i+2},(_,j)=&gt;j*3-10),i-5]</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
(_,i)=>[Array.from({length:i+2},(_,j)=>j*3-10),i-5]
~~~
