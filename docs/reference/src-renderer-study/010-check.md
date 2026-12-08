# check

[Module](README.md) · [Source at line 75](../../../src/renderer/study.js#L75)

Produces <code>'&lt;label class="check"&gt;&lt;input type="checkbox" data-act="review" data-arg="' + escape(key) + '" ' + (state.reviewed[key] …</code> inside studyView.

**Inputs** <code>key</code>, <code>label</code>

**Enclosing function** <code>studyView</code>

**Calls** <code>escape</code>

**Return expressions** <code>'&lt;label class="check"&gt;&lt;input type="checkbox" data-act="review" data-arg="' + escape(key) + '" ' + (state.reviewed[key] …</code>

[See this feature in the running application](../../images/learn.png)

## Implementation

~~~javascript
(key, label) =>
    '<label class="check"><input type="checkbox" data-act="review" data-arg="' +
    escape(key) +
    '" ' +
    (state.reviewed[key] ? "checked" : "") +
    ">" +
    escape(label) +
    "</label>"
~~~
