# mapOf callback

[Module](README.md) · [Source at line 45](../../../src/main/study-services.cjs#L45)

Callback supplied to mapOf inside guarded callback.

**Inputs** <code>arr</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>list</code>

**Return expressions** <code>list(arr,p=&gt;object(p)&amp;&amp;http(p.url)&amp;&amp;text(p.title))</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
arr=>list(arr,p=>object(p)&&http(p.url)&&text(p.title))
~~~
