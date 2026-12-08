# http

[Module](README.md) · [Source at line 38](../../../src/main/study-services.cjs#L38)

Produces <code>["http:","https:"].includes(new URL(v).protocol)</code> inside handle(readBackup) callback.

**Inputs** <code>v</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>["http:","https:"].includes</code>

**Return expressions** <code>["http:","https:"].includes(new URL(v).protocol)</code>, <code>false</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
v=>{try{return ["http:","https:"].includes(new URL(v).protocol);}catch{return false;}}
~~~
