# cache

[Module](README.md) · [Source at line 38](../../../src/main/solutions.cjs#L38)

Produces <code>dir</code> inside install.

**Inputs** No explicit parameters.

**Enclosing function** <code>install</code>

**Calls** <code>path.join</code>, <code>app.getPath</code>, <code>fs.mkdirSync</code>

**Return expressions** <code>dir</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
() => {
    const dir = path.join(app.getPath("userData"), "solutions");
    fs.mkdirSync(dir, { recursive: true });
    return dir;
  }
~~~
