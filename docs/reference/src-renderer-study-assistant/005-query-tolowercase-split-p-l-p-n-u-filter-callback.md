# query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter callback

[Module](README.md) · [Source at line 29](../../../src/renderer/study-assistant.js#L29)

Callback supplied to query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter inside findPassages.

**Inputs** <code>w</code>

**Enclosing function** <code>findPassages</code>

**Return expressions** <code>w.length&gt;1</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
w=>w.length>1
~~~
