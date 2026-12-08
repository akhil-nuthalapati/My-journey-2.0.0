# list callback

[Module](README.md) · [Source at line 54](../../../src/main/study-services.cjs#L54)

Callback supplied to list inside guarded callback.

**Inputs** <code>r</code>

**Enclosing function** <code>guarded callback</code>

**Calls** <code>item</code>, <code>text</code>, <code>/^data:image\/(?:png&#124;jpeg);base64,/.test</code>

**Return expressions** <code>item(r)&amp;&amp;text(r.title)&amp;&amp;text(r.evidence)&amp;&amp;(!r.artifact&amp;#124;&amp;#124;text(r.artifact.name)&amp;&amp;(!r.artifact.image&amp;#124;&amp;#124;…</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
r=>item(r)&&text(r.title)&&text(r.evidence)&&(!r.artifact||text(r.artifact.name)&&(!r.artifact.image||/^data:image\/(?:png|jpeg);base64,/.test(r.artifact.image)))
~~~
