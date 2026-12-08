# consume

[Module](README.md) · [Source at line 21](../../../src/main/study-services.cjs#L21)

Coordinates <code>line.trim</code>, <code>JSON.parse</code>, <code>Error</code>, <code>getWindow()?.webContents.send</code> inside handle(tutor) callback.

**Inputs** <code>line</code>

**Enclosing function** <code>handle(tutor) callback</code>

**Calls** <code>line.trim</code>, <code>JSON.parse</code>, <code>Error</code>, <code>getWindow()?.webContents.send</code>, <code>getWindow</code>

**Assignments** <code>answer</code>, <code>done</code>

**Explicit errors** <code>Error(item.error)</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
function consume(line){if(!line.trim())return;const item=JSON.parse(line);if(item.error)throw Error(item.error);const token=item.message?.content||"";answer+=token;if(token)getWindow()?.webContents.send("tutor-text",token);if(item.done)done=true;}
~~~
