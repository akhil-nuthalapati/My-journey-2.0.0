# Array.from callback

[Module](README.md) · [Source at line 39](../../../src/renderer/atmosphere.js#L39)

Callback supplied to Array.from inside paintAtmosphere.

**Inputs** <code>_</code>, <code>i</code>

**Enclosing function** <code>paintAtmosphere</code>

**Calls** <code>(period * ((i * 5 % 12) + .5) / 12).toFixed</code>

**Return expressions** <code>'&lt;svg viewBox="-2 -2 33 33" style="left:' + left + "%;--rest-x:"+left+"%;--rest-y:"+top+ "%;top:" + top + "%;--motif:" …</code>

[See this feature in the running application](../../images/settings.png)

## Implementation

~~~javascript
(_, i) => {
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
    }
~~~
