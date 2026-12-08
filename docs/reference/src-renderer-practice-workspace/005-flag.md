# flag

[Module](README.md) · [Source at line 17](../../../src/renderer/practice-workspace.js#L17)

Produces <code>'&lt;label class="work-check"&gt;&lt;input type="checkbox" data-flag="'+key+'" '+(value?'checked':'')+'&gt;'+label+'&lt;/label&gt;'</code> inside practicePage.

**Inputs** <code>key</code>, <code>label</code>, <code>value</code>

**Enclosing function** <code>practicePage</code>

**Return expressions** <code>'&lt;label class="work-check"&gt;&lt;input type="checkbox" data-flag="'+key+'" '+(value?'checked':'')+'&gt;'+label+'&lt;/label&gt;'</code>

[See this feature in the running application](../../images/question.png)

## Implementation

~~~javascript
(key,label,value)=>'<label class="work-check"><input type="checkbox" data-flag="'+key+'" '+(value?'checked':'')+'>'+label+'</label>'
~~~
