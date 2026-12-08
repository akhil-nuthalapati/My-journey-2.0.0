# catalog.filter callback

[Module](README.md) · [Source at line 25](../../../src/main/ollama-setup.cjs#L25)

Callback supplied to catalog.filter inside specs.

**Inputs** <code>m</code>

**Enclosing function** <code>specs</code>

**Return expressions** <code>ram&gt;=m.ram &amp;&amp; (gpu?.vram&amp;#124;&amp;#124;0)&gt;=m.vram &amp;&amp; (disk===null&amp;#124;&amp;#124;disk*GiB&gt;=m.gb*1e9+2*GiB)</code>

[See this feature in the running application](../../images/models.png)

## Implementation

~~~javascript
m=>ram>=m.ram && (gpu?.vram||0)>=m.vram && (disk===null||disk*GiB>=m.gb*1e9+2*GiB)
~~~
