# wc.on callback

[Module](README.md) · [Source at line 134](../../../src/main/desktop.cjs#L134)

Callback supplied to wc.on inside loadPage.

**Inputs** <code>e</code>, <code>url</code>

**Enclosing function** <code>loadPage</code>

**Calls** <code>allowed</code>, <code>e.preventDefault</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e, url) => {
        if (!allowed(url)) e.preventDefault();
      }
~~~
