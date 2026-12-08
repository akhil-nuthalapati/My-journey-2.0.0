# (await response.json()).items.map callback

[Module](README.md) · [Source at line 188](../../../src/main/desktop.cjs#L188)

Callback supplied to (await response.json()).items.map inside handle(lookup) callback.

**Inputs** <code>r</code>

**Enclosing function** <code>handle(lookup) callback</code>

**Return expressions** <code>{ name: r.full_name, url: r.html_url, }</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(r) => ({
      name: r.full_name,
      url: r.html_url,
    })
~~~
