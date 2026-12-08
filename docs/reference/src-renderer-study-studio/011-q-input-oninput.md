# q("input").oninput

[Module](README.md) · [Source at line 24](../../../src/renderer/study-studio.js#L24)

Implements q("input").oninput in draw.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>q("[data-hits]").replaceChildren</code>, <code>q</code>, <code>findPassages</code>, <code>document.createElement</code>, <code>r.text.slice</code>, <code>el.append</code>, <code>q("[data-hits]").append</code>

**Assignments** <code>btn.textContent</code>, <code>btn.onclick</code>, <code>text.textContent</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{q("[data-hits]").replaceChildren();for(const r of findPassages(index,q("input").value)){const el=document.createElement("div"),btn=document.createElement("button"),text=document.createElement("p");btn.textContent=r.title;btn.onclick=()=>nav(r.route);text.textContent=r.text.slice(0,220);el.append(btn,text);q("[data-hits]").append(el);}}
~~~
