# handle(solution) callback

[Module](README.md) · [Source at line 57](../../../src/main/solutions.cjs#L57)

Resolve a problem URL into three independently available results: collection, reference and cached draft.

**Inputs** <code>url</code>

**Enclosing function** <code>install</code>

**Calls** <code>slug</code>, <code>read</code>, <code>path.join</code>, <code>file</code>

**Return expressions** <code>{ collection: slug(url) ? read(path.join(__dirname,"../../dist/neetcode",slug(url)+".json")) : null, reference: slug(ur…</code>

[See this feature in the running application](../../images/solution.png)

## Implementation

~~~javascript
(url) => ({
    collection: slug(url) ? read(path.join(__dirname,"../../dist/neetcode",slug(url)+".json")) : null,
    reference: slug(url)
      ? read(path.join(__dirname, "../../dist/solutions", slug(url) + ".json"))
      : read(path.join(__dirname, "../../dist/solutions/platform-cores.json"))?.[
          url
        ] || null,
    draft: read(file(url)),
  })
~~~
