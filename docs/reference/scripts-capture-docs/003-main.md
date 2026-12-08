# main

[Module](README.md) · [Source at line 11](../../../scripts/capture-docs.cjs#L11)

Produces <code>p.locator("nav").getByRole("button",{name,exact:true}).click()</code> inside capture.

**Inputs** <code>name</code>

**Enclosing function** <code>capture</code>

**Calls** <code>p.locator("nav").getByRole("button",{name,exact:true}).click</code>, <code>p.locator("nav").getByRole</code>, <code>p.locator</code>

**Return expressions** <code>p.locator("nav").getByRole("button",{name,exact:true}).click()</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
name=>p.locator("nav").getByRole("button",{name,exact:true}).click()
~~~
