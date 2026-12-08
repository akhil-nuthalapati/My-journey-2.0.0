# trigger.onclick

[Module](README.md) · [Source at line 38](../../../src/renderer/tour.js#L38)

Implements trigger.onclick in setupGuide.

**Inputs** No explicit parameters.

**Enclosing function** <code>setupGuide</code>

**Calls** <code>capture</code>, <code>show</code>

**Assignments** <code>restore</code>, <code>index</code>

[See this feature in the running application](../../images/guide.png)

## Implementation

~~~javascript
()=>{restore=capture();index=0;show();}
~~~
