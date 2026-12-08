# draw

[Module](README.md) · [Source at line 113](../../../src/renderer/forest.js#L113)

Coordinates <code>renderer.setSize</code>, <code>Math.max</code>, <code>performance.now</code>, <code>Math.min</code> inside forest.

**Inputs** No explicit parameters.

**Enclosing function** <code>forest</code>

**Calls** <code>renderer.setSize</code>, <code>Math.max</code>, <code>performance.now</code>, <code>Math.min</code>, <code>cam.lookAt</code>, <code>point</code>, <code>signs[selected].scale.setScalar</code>, <code>Math.sin</code>, <code>cam.updateProjectionMatrix</code>, <code>renderer.render</code>, <code>requestAnimationFrame</code>

**Assignments** <code>cam.aspect</code>, <code>cam.position.z</code>, <code>cam.position.x</code>, <code>signs[selected].position.y</code>, <code>frame</code>

## Implementation

~~~javascript
function draw() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.position.z =
      Math.max(15, 29 / cam.aspect) +
      (motion ? Math.max(0, 1 - (performance.now() - start) / 1000) * 2 : 0);
    const phase = motion ? Math.min(1, (performance.now() - start) / 1150) : 1;
    const smooth = phase * phase * (3 - 2 * phase);
    const x = -9 + (previous + (selected - previous) * smooth) * 1.65;
    cam.position.x = 10 + x * 0.17;
    cam.lookAt(x * 0.3, 0, point(x) * 0.25);
    signs[selected].scale.setScalar(1.35 + 0.2 * Math.sin(phase * Math.PI));
    signs[selected].position.y = 1.55 + 0.35 * Math.sin(phase * Math.PI);
    cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    if (motion && performance.now() - start < 1160)
      frame = requestAnimationFrame(draw);
  }
~~~
