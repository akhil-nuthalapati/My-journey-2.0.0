# inline

[Module](README.md) · [Source at line 113](../../../scripts/document-reference.mjs#L113)

Produces <code>"&lt;code&gt;"+String(s).replaceAll("&amp;","&amp;amp;").replaceAll("&lt;","&amp;lt;").replaceAll("&gt;","&amp;gt;").replaceAll("&amp;#124;","&amp;#124;")+…</code>.

**Inputs** <code>s</code>

**Calls** <code>String(s).replaceAll("&amp;","&amp;amp;").replaceAll("&lt;","&amp;lt;").replaceAll("&gt;","&amp;…</code>, <code>String(s).replaceAll("&amp;","&amp;amp;").replaceAll("&lt;","&amp;lt;").replaceAll</code>, <code>String(s).replaceAll("&amp;","&amp;amp;").replaceAll</code>, <code>String(s).replaceAll</code>, <code>String</code>

**Return expressions** <code>"&lt;code&gt;"+String(s).replaceAll("&amp;","&amp;amp;").replaceAll("&lt;","&amp;lt;").replaceAll("&gt;","&amp;gt;").replaceAll("&amp;#124;","&amp;#124;")+…</code>

## Implementation

~~~javascript
s=>"<code>"+String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll("|","&#124;")+"</code>"
~~~
