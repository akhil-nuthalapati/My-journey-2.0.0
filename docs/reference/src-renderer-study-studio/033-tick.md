# tick

[Module](README.md) · [Source at line 62](../../../src/renderer/study-studio.js#L62)

Display the time remaining until the active focus session ends.

**Inputs** No explicit parameters.

**Enclosing function** <code>draw</code>

**Calls** <code>clearInterval</code>, <code>Math.ceil</code>, <code>Date.now</code>, <code>m.answers.push</code>, <code>finish</code>, <code>q</code>, <code>Math.floor</code>

**Assignments** <code>q("[data-time]").textContent</code>

[See this feature in the running application](../../images/recall.png)

## Implementation

~~~javascript
()=>{if(!host.isConnected){clearInterval(timer);return;}const secs=Math.ceil((m.end-Date.now())/1000);if(secs<=0){if(m.draft)m.answers.push(m.draft);finish();}else q("[data-time]").textContent=Math.floor(secs/60)+"m "+secs%60+"s remaining";}
~~~
