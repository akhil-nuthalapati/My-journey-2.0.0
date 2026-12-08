# renderer.domElement.onclick

[Module](README.md) · [Source at line 96](../../../src/renderer/forest.js#L96)

Implements renderer.domElement.onclick in forest.

**Inputs** <code>e</code>

**Enclosing function** <code>forest</code>

**Calls** <code>host.getBoundingClientRect</code>, <code>ray.setFromCamera</code>, <code>ray.intersectObjects</code>, <code>onPick</code>

## Implementation

~~~javascript
(e) => {
    const b = host.getBoundingClientRect(),
      ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - b.left) / b.width) * 2 - 1,
        1 - ((e.clientY - b.top) / b.height) * 2,
      ),
      cam,
    );
    const hit = ray.intersectObjects(signs)[0];
    if (hit) onPick(hit.object.userData.month);
  }
~~~
