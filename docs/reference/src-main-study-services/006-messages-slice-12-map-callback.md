# messages.slice(-12).map callback

[Module](README.md) · [Source at line 17](../../../src/main/study-services.cjs#L17)

Callback supplied to messages.slice(-12).map inside handle(tutor) callback.

**Inputs** <code>m</code>

**Enclosing function** <code>handle(tutor) callback</code>

**Calls** <code>String(m.content).slice</code>, <code>String</code>

**Return expressions** <code>{role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,1600)}</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,1600)})
~~~
