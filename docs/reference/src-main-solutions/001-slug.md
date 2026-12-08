# slug

[Module](README.md) · [Source at line 4](../../../src/main/solutions.cjs#L4)

Produces <code>match?.[1]</code>.

**Inputs** <code>url</code>

**Calls** <code>/^https:\/\/leetcode\.com\/problems\/([a-z0-9-]+)\/?$/.exec</code>

**Return expressions** <code>match?.[1]</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
function slug(url) {
  const match = /^https:\/\/leetcode\.com\/problems\/([a-z0-9-]+)\/?$/.exec(
    url,
  );
  return match?.[1];
}
~~~
