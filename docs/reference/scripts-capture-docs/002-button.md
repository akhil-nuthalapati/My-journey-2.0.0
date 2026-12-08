# button

[Module](README.md) · [Source at line 10](../../../scripts/capture-docs.cjs#L10)

Produces <code>p.getByRole("button",{name,exact:true})</code> inside capture.

**Inputs** <code>name</code>

**Enclosing function** <code>capture</code>

**Calls** <code>p.getByRole</code>

**Return expressions** <code>p.getByRole("button",{name,exact:true})</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
name=>p.getByRole("button",{name,exact:true})
~~~
