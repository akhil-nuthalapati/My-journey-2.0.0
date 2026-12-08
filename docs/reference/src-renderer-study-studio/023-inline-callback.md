# inline callback

[Module](README.md) · [Source at line 44](../../../src/renderer/study-studio.js#L44)

Coordinates <code>reader.readAsDataURL</code> inside q("form").onsubmit.

**Inputs** <code>resolve</code>, <code>reject</code>

**Enclosing function** <code>q("form").onsubmit</code>

**Calls** <code>reader.readAsDataURL</code>

**Assignments** <code>reader.onload</code>, <code>reader.onerror</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
(resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);}
~~~
