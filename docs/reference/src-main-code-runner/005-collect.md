# collect

[Module](README.md) · [Source at line 15](../../../src/main/code-runner.cjs#L15)

Coordinates <code>kill</code>, <code>chunks.push</code> inside inline callback.

**Inputs** <code>data</code>

**Enclosing function** <code>inline callback</code>

**Calls** <code>kill</code>, <code>chunks.push</code>

**Assignments** <code>size</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
function collect(data){size+=data.length;if(size>65536)kill("Output exceeded 64 KiB.");else chunks.push(data);}
~~~
