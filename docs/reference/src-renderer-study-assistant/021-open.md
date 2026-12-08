# open

[Module](README.md) · [Source at line 60](../../../src/renderer/study-assistant.js#L60)

Coordinates <code>get</code>, <code>history</code>, <code>context</code>, <code>get("prompt").focus</code> inside mountTutor.

**Inputs** <code>mode</code>, <code>prompt</code>

**Enclosing function** <code>mountTutor</code>

**Calls** <code>get</code>, <code>history</code>, <code>context</code>, <code>get("prompt").focus</code>

**Assignments** <code>pane.hidden</code>, <code>get("mode").value</code>, <code>get("prompt").value</code>, <code>chat</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function open(mode,prompt){
    pane.hidden=false;if(busy)return;
    if(mode)get("mode").value=mode;
    if(prompt)get("prompt").value=prompt;
    if(prompt)chat=null;history();context();get("prompt").focus();
  }
~~~
