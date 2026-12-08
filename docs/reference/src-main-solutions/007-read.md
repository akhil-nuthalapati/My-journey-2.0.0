# read

[Module](README.md) · [Source at line 49](../../../src/main/solutions.cjs#L49)

Produces <code>JSON.parse(fs.readFileSync(p, "utf8"))</code> inside install.

**Inputs** <code>p</code>

**Enclosing function** <code>install</code>

**Calls** <code>JSON.parse</code>, <code>fs.readFileSync</code>

**Return expressions** <code>JSON.parse(fs.readFileSync(p, "utf8"))</code>, <code>null</code>

**Explicit errors** <code>e</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
function read(p) {
    try {
      return JSON.parse(fs.readFileSync(p, "utf8"));
    } catch (e) {
      if (e.code === "ENOENT") return null;
      throw e;
    }
  }
~~~
