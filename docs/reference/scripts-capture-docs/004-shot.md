# shot

[Module](README.md) · [Source at line 12](../../../scripts/capture-docs.cjs#L12)

Coordinates <code>(area&#124;&#124;p).screenshot</code>, <code>path.join</code> inside capture.

**Inputs** <code>name</code>, <code>area</code>

**Enclosing function** <code>capture</code>

**Calls** <code>(area&#124;&#124;p).screenshot</code>, <code>path.join</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
async(name,area)=>{await (area||p).screenshot({path:path.join("docs/images",name+".png"),animations:"disabled"});}
~~~
