# inline callback

[Module](README.md) · [Source at line 134](../../../src/renderer/forest.js#L134)

Coordinates <code>cancelAnimationFrame</code>, <code>draw</code> inside forest.

**Inputs** No explicit parameters.

**Enclosing function** <code>forest</code>

**Calls** <code>cancelAnimationFrame</code>, <code>draw</code>

## Implementation

~~~javascript
() => {
    cancelAnimationFrame(frame);
    draw();
  }
~~~
