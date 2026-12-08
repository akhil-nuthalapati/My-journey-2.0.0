# forest

[Module](README.md) · [Source at line 2](../../../src/renderer/forest.js#L2)

Produces <code>() =&gt; { obs.disconnect(); cancelAnimationFrame(frame); geo.dispose(); box.dispose(); mats.forEach((m) =&gt; m.dispose()); …</code>.

**Inputs** <code>host</code>, <code>onPick</code>, <code>progress = []</code>, <code>selected = 0</code>, <code>previous = 0</code>, <code>animate = true</code>

**Calls** <code>renderer.setPixelRatio</code>, <code>Math.min</code>, <code>host.append</code>, <code>cam.position.set</code>, <code>cam.lookAt</code>, <code>scene.add</code>, <code>sun.position.set</code>, <code>mesh</code>, <code>point</code>, <code>Math.atan</code>, <code>Math.cos</code>, <code>rand</code> (additional operations appear in the source below).

**Assignments** <code>scene.background</code>, <code>scene.fog</code>, <code>plank.rotation.y</code>, <code>canvas.width</code>, <code>canvas.height</code>, <code>c.fillStyle</code>, <code>c.strokeStyle</code>, <code>c.lineWidth</code>, <code>c.font</code>, <code>c.textAlign</code>, <code>s.userData.month</code>, <code>renderer.domElement.onclick</code>

**Return expressions** <code>() =&gt; { obs.disconnect(); cancelAnimationFrame(frame); geo.dispose(); box.dispose(); mats.forEach((m) =&gt; m.dispose()); …</code>

## Implementation

~~~javascript
function forest(
  host,
  onPick,
  progress = [],
  selected = 0,
  previous = 0,
  animate = true,
) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  host.append(renderer.domElement);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(37, 1, 0.1, 100);
  scene.background = new T.Color("#eaf1df");
  scene.fog = new T.FogExp2("#eaf1df", 0.031);
  cam.position.set(10, 11, 17);
  cam.lookAt(0, 0, 0);
  scene.add(new T.HemisphereLight(0xfffbee, 0x809367, 2.4));
  const sun = new T.DirectionalLight(0xffeed1, 2.5);
  sun.position.set(-4, 9, 4);
  scene.add(sun);
  const geo = new T.ConeGeometry(1, 1, 7),
    box = new T.BoxGeometry(1, 1, 1);
  const mats = new Map();
  function mesh(g, c, x, y, z, sx, sy, sz) {
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, flatShading: true }));
    const a = new T.Mesh(g, mats.get(c));
    a.position.set(x, y, z);
    a.scale.set(sx, sy, sz);
    scene.add(a);
    return a;
  }
  mesh(box, "#c5d6ab", 0, -0.6, 0, 22, 1, 11);
  const point = (x) => Math.sin(x * 0.58) * 1.45;
  for (let i = 0; i < 110; i++) {
    const x = -10 + i * 0.18;
    const plank = mesh(box, "#aa8460", x, 0.07, point(x), 0.19, 0.16, 1.3);
    plank.rotation.y = -Math.atan(0.84 * Math.cos(x * 0.58));
  }
  let rnd = 37;
  function rand() {
    rnd = (rnd * 16807) % 2147483647;
    return rnd / 2147483647;
  }
  for (let i = 0; i < 95; i++) {
    const x = rand() * 21 - 10.5,
      z = rand() * 10 - 5;
    if (Math.abs(z - point(x)) < 1.15) continue;
    const h = 0.8 + rand() * 2;
    mesh(box, "#735941", x, h * 0.2, z, 0.17, h * 0.5, 0.17);
    mesh(
      geo,
      i % 2 ? "#779969" : "#9bb989",
      x,
      h * 0.74,
      z,
      h * 0.33,
      h,
      h * 0.33,
    );
  }
  const signs = [],
    textures = [];
  for (let i = 0; i < 12; i++) {
    const x = -9 + i * 1.65,
      z = point(x);
    mesh(box, "#745b43", x, 0.6, z, 0.08, 1, 0.08);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 96;
    const c = canvas.getContext("2d");
    c.fillStyle = i === 4 ? "#416c44" : "#fffbee";
    c.beginPath();
    c.arc(48, 48, 42, 0, Math.PI * 2);
    c.fill();
    if (progress[i] > 0) {
      c.beginPath();
      c.strokeStyle = "#47754b";
      c.lineWidth = 8;
      c.arc(48, 48, 42, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * progress[i]);
      c.stroke();
    }
    c.fillStyle = i === 4 ? "white" : "#624a38";
    c.font = "bold 46px sans-serif";
    c.textAlign = "center";
    c.fillText(i + 1, 48, 64);
    const map = new T.CanvasTexture(canvas);
    textures.push(map);
    const s = new T.Sprite(new T.SpriteMaterial({ map }));
    s.position.set(x, 1.35, z);
    s.userData.month = i;
    scene.add(s);
    signs.push(s);
  }
  renderer.domElement.onclick = (e) => {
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
  };
  const motion =
    animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0,
    start = performance.now();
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
  const obs = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    draw();
  });
  obs.observe(host);
  return () => {
    obs.disconnect();
    cancelAnimationFrame(frame);
    geo.dispose();
    box.dispose();
    mats.forEach((m) => m.dispose());
    signs.forEach((s) => s.material.dispose());
    textures.forEach((t) => t.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
~~~
