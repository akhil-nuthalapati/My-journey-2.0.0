# destinations.map callback

[Module](README.md) · [Source at line 447](../../../src/renderer/app.js#L447)

Callback supplied to destinations.map inside render.

**Inputs** <code>[label,to]</code>, <code>i</code>

**Enclosing function** <code>render</code>

**Return expressions** <code>'&lt;button data-act="nav" data-arg="'+to+'" aria-label="'+label+'" title="'+label+'" '+(label===mainPage?'class="active" …</code>

[See this feature in the running application](../../images/today.png)

## Implementation

~~~javascript
([label,to],i)=>'<button data-act="nav" data-arg="'+to+'" aria-label="'+label+'" title="'+label+'" '+(label===mainPage?'class="active" aria-current="page"':'')+'><span aria-hidden="true">'+icons[i]+'</span><span>'+label+'</span></button>'
~~~
