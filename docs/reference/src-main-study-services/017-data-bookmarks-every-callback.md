# data.bookmarks.every callback

[Module](README.md) · [Source at line 43](../../../src/main/study-services.cjs#L43)

Callback supplied to data.bookmarks.every inside handle(readBackup) callback.

**Inputs** <code>r</code>

**Enclosing function** <code>handle(readBackup) callback</code>

**Calls** <code>Array.isArray</code>, <code>text</code>, <code>http</code>

**Return expressions** <code>Array.isArray(r)&amp;&amp;text(r[0])&amp;&amp;http(r[1])</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>Array.isArray(r)&&text(r[0])&&http(r[1])
~~~
