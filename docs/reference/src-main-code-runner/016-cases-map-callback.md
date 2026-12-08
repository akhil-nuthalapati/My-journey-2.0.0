# cases.map callback

[Module](README.md) · [Source at line 43](../../../src/main/code-runner.cjs#L43)

Callback supplied to cases.map inside runCode.

**Inputs** <code>[nums,target]</code>, <code>i</code>

**Enclosing function** <code>runCode</code>

**Calls** <code>nums.indexOf</code>

**Return expressions** <code>{nums,target,expected:nums.indexOf(target),actual:values[i]}</code>

[See this feature in the running application](../../images/runner.png)

## Implementation

~~~javascript
([nums,target],i)=>({nums,target,expected:nums.indexOf(target),actual:values[i]})
~~~
