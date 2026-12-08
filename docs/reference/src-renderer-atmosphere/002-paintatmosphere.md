# paintAtmosphere

[Module](README.md) · [Source at line 27](../../../src/renderer/atmosphere.js#L27)

Coordinates <code>document.querySelector</code>, <code>document.createElement</code>, <code>layer.setAttribute</code>, <code>document.body.prepend</code>.

**Inputs** <code>subject</code>, <code>shape</code>, <code>p</code>

**Calls** <code>document.querySelector</code>, <code>document.createElement</code>, <code>layer.setAttribute</code>, <code>document.body.prepend</code>, <code>Array.from({ length: 12 }, (_, i) =&gt; {</code>, <code>Array.from</code>, <code>layer.classList.toggle</code>

**Assignments** <code>layer</code>, <code>layer.id</code>, <code>layer.dataset.subject</code>, <code>layer.dataset.flow</code>, <code>layer.innerHTML</code>, <code>layer.dataset.density</code>, <code>layer.dataset.size</code>, <code>layer.hidden</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
function paintAtmosphere(subject, shape, p) {
  let layer = document.querySelector("#atmosphere");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "atmosphere";
    layer.setAttribute("aria-hidden", "true");
    document.body.prepend(layer);
  }
  if (layer.dataset.subject !== subject) {
    const [motion, fill, stroke] = scenes[shape] || scenes.star;
    layer.dataset.subject = subject;
    layer.dataset.flow = motion;
    layer.innerHTML = Array.from({ length: 12 }, (_, i) => {
      const left = (i * 37 + 5) % 104,
        top = (i * 31 + 7) % 102,
        size = 6.2 + (i % 4) * 1.25,
        period = 17 + (i % 5) * 3;
      const bubble = shape === "fish" && i % 3 === 0;
      return (
        '<svg viewBox="-2 -2 33 33" style="left:' +
        left + "%;--rest-x:"+left+"%;--rest-y:"+top+
        "%;top:" +
        top +
        "%;--motif:" +
        size +
        "vmin;--period:" +
        period +
        "s;animation-delay:-" +
        (period * ((i * 5 % 12) + .5) / 12).toFixed(2) +
        "s;--tilt:" +
        (((i * 17) % 75) - 35) +
        'deg">' +
        (bubble
          ? '<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor"/>'
          : '<path fill="currentColor" d="' +
            fill +
            '"/><path d="' +
            stroke +
            '" fill="none" stroke="currentColor" stroke-width="1.6"/>') +
        "</svg>"
      );
    }).join("");
  }
  layer.dataset.density=p.sceneDensity||"full";
  layer.dataset.size=p.sceneSize||"large";
  layer.hidden = p.scenes === false;
  layer.classList.toggle(
    "quiet",
    !p.motion || p.ambientLoop === false || document.hidden,
  );
}
~~~
