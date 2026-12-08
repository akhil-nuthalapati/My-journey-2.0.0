# mesh

[Module](README.md) · [Source at line 26](../../../src/renderer/forest.js#L26)

Produces <code>a</code> inside forest.

**Inputs** <code>g</code>, <code>c</code>, <code>x</code>, <code>y</code>, <code>z</code>, <code>sx</code>, <code>sy</code>, <code>sz</code>

**Enclosing function** <code>forest</code>

**Calls** <code>mats.has</code>, <code>mats.set</code>, <code>mats.get</code>, <code>a.position.set</code>, <code>a.scale.set</code>, <code>scene.add</code>

**Return expressions** <code>a</code>

## Implementation

~~~javascript
function mesh(g, c, x, y, z, sx, sy, sz) {
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, flatShading: true }));
    const a = new T.Mesh(g, mats.get(c));
    a.position.set(x, y, z);
    a.scale.set(sx, sy, sz);
    scene.add(a);
    return a;
  }
~~~
