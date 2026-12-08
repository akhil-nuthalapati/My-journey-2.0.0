const scenes = {
  leaf: ["fall", "M2 23Q0 4 23 1Q25 19 2 23Z", "M3 22L20 5"],
  seed: ["fall", "M2 23Q0 4 23 1Q25 19 2 23Z", "M3 22L20 5"],
  cloud: ["across", "M1 18Q0 12 6 12Q6 3 14 7Q20 2 23 11Q30 12 27 18Z", ""],
  fish: ["across", "M1 12Q9 1 21 11L28 5V19L21 13Q10 25 1 12Z", "M7 10h2"],
  steam: ["rise", "", "M8 26C0 17 18 13 9 3M18 24C10 16 27 12 18 1"],
  ninja: ["glint", "M14 0L17 10L28 14L17 17L14 28L11 17L0 14L11 11Z", ""],
  gear: ["wheel", "", "M14 4a10 10 0 1 0 .1 0M14 0v7m0 14v7M0 14h7m14 0h7"],
  gem: ["wheel", "M1 10L8 3H21L28 10L14 26Z", "M2 10h24M9 4l5 21 6-20"],
  scale: ["across", "", "M0 9h27M4 15h17M4 21h21"],
  ticket: ["across", "M2 8h21v11H2Z", "M6 11h10"],
  ship: ["across", "", "M0 12q6-6 13 0t14 0M0 18q6-6 13 0t14 0"],
  ring: [
    "wheel",
    "",
    "M3 14a11 5 0 1 0 22 0a11 5 0 1 0-22 0M14 4a9 9 0 1 0 .1 0",
  ],
  bird: ["across", "", "M0 7q7 1 13 11Q20 8 28 8"],
  bolt: ["rise", "M18 0L4 16h9l-4 12L25 11h-9Z", ""],
  pulse: ["across", "", "M0 15h6l4-9 4 16 4-19 4 12h6"],
  block: ["wheel", "", "M2 8l12-6 12 6-12 7zM2 8v12l12 7 12-7V8M14 15v12"],
  star: ["glint", "M14 1l3 9 10 1-8 7 2 9-7-5-8 5 2-10-8-6 11-1z", ""],
  devil: ["rise", "M14 28Q0 27 5 15l4-8 3 9Q19 11 16 1q19 16 7 24z", ""],
  book: ["fall", "M2 3l10-1 3 19-10 3z", "M5 7l5-1m-5 4 6-1"],
};
document.addEventListener("visibilitychange",()=>document.body.classList.toggle("scene-suspended",document.hidden));
export function paintAtmosphere(subject, shape, p) {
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
