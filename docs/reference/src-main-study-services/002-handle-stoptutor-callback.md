# handle(stopTutor) callback

[Module](README.md) · [Source at line 5](../../../src/main/study-services.cjs#L5)

Abort the active chat request through its AbortController.

**Inputs** No explicit parameters.

**Enclosing function** <code>install</code>

**Calls** <code>running?.abort</code>

**Return expressions** <code>running?.abort()</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
()=>running?.abort()
~~~
