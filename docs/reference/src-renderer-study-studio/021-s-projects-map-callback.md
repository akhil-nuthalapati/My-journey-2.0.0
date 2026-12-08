# s.projects.map callback

[Module](README.md) · [Source at line 38](../../../src/renderer/study-studio.js#L38)

Callback supplied to s.projects.map inside draw.

**Inputs** <code>p</code>, <code>i</code>

**Enclosing function** <code>draw</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;section&gt;&lt;h3&gt;'+escape(p.title)+'&lt;/h3&gt;&lt;p&gt;'+escape(p.evidence)+'&lt;/p&gt;'+(p.artifact?'&lt;details&gt;&lt;summary&gt;'+escape(p.artifact…</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
(p,i)=>'<section><h3>'+escape(p.title)+'</h3><p>'+escape(p.evidence)+'</p>'+(p.artifact?'<details><summary>'+escape(p.artifact.name)+'</summary>'+(p.artifact.image?'<img class="evidence-image" alt="Project evidence" src="'+escape(p.artifact.image)+'">':'<pre>'+escape(p.artifact.text)+'</pre>')+'</details>':'')+'<button data-project="'+i+'">Prepare interview walkthrough</button></section>'
~~~
