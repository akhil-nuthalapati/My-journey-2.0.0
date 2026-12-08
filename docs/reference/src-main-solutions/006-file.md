# file

[Module](README.md) · [Source at line 43](../../../src/main/solutions.cjs#L43)

Produces <code>path.join( cache(), require("node:crypto").createHash("sha256").update(url).digest("hex") + ".json", )</code> inside install.

**Inputs** <code>url</code>

**Enclosing function** <code>install</code>

**Calls** <code>path.join</code>, <code>cache</code>, <code>require("node:crypto").createHash("sha256").update(url).digest</code>, <code>require("node:crypto").createHash("sha256").update</code>, <code>require("node:crypto").createHash</code>, <code>require</code>

**Return expressions** <code>path.join( cache(), require("node:crypto").createHash("sha256").update(url).digest("hex") + ".json", )</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(url) =>
    path.join(
      cache(),
      require("node:crypto").createHash("sha256").update(url).digest("hex") +
        ".json",
    )
~~~
