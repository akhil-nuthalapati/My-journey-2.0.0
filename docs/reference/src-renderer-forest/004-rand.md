# rand

[Module](README.md) · [Source at line 43](../../../src/renderer/forest.js#L43)

Produces <code>rnd / 2147483647</code> inside forest.

**Inputs** No explicit parameters.

**Enclosing function** <code>forest</code>

**Assignments** <code>rnd</code>

**Return expressions** <code>rnd / 2147483647</code>

## Implementation

~~~javascript
function rand() {
    rnd = (rnd * 16807) % 2147483647;
    return rnd / 2147483647;
  }
~~~
