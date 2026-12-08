# list callback

[Module](README.md) · [Source at line 45](../../../src/main/study-services.cjs#L45)

Callback supplied to list inside mapOf callback.

**Inputs** <code>p</code>

**Enclosing function** <code>mapOf callback</code>

**Calls** <code>object</code>, <code>http</code>, <code>text</code>

**Return expressions** <code>object(p)&amp;&amp;http(p.url)&amp;&amp;text(p.title)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
p=>object(p)&&http(p.url)&&text(p.title)
~~~
