# inline callback

[Module](README.md) · [Source at line 139](../../../src/renderer/forest.js#L139)

Coordinates <code>obs.disconnect</code>, <code>cancelAnimationFrame</code>, <code>geo.dispose</code>, <code>box.dispose</code> inside forest.

**Inputs** No explicit parameters.

**Enclosing function** <code>forest</code>

**Calls** <code>obs.disconnect</code>, <code>cancelAnimationFrame</code>, <code>geo.dispose</code>, <code>box.dispose</code>, <code>mats.forEach</code>, <code>signs.forEach</code>, <code>textures.forEach</code>, <code>renderer.dispose</code>, <code>renderer.forceContextLoss</code>

## Implementation

~~~javascript
() => {
    obs.disconnect();
    cancelAnimationFrame(frame);
    geo.dispose();
    box.dispose();
    mats.forEach((m) => m.dispose());
    signs.forEach((s) => s.material.dispose());
    textures.forEach((t) => t.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  }
~~~
