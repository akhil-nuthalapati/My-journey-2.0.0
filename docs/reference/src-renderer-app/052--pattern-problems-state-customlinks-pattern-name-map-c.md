# [ ...pattern.problems, ...(state.customLinks[pattern.name] &#124;&#124; []), ].map callback

[Module](README.md) · [Source at line 285](../../../src/renderer/app.js#L285)

Callback supplied to [
                  ...pattern.problems,
                  ...(stat… inside chapters
          .map callback.

**Inputs** <code>p</code>

**Enclosing function** <code>chapters
          .map callback</code>

**Return expressions** <code>[p.url, p]</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(p) => [p.url, p]
~~~
