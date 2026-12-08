# wc.session.on(will-download) callback

[Module](README.md) · [Source at line 128](../../../src/main/desktop.cjs#L128)

Callback supplied to wc.session.on for will-download inside loadPage.

**Inputs** <code>e</code>

**Enclosing function** <code>loadPage</code>

**Calls** <code>e.preventDefault</code>

**Return expressions** <code>e.preventDefault()</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
(e) => e.preventDefault()
~~~
