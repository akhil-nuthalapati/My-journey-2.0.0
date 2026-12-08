# sync

[Module](README.md) · [Source at line 84](../../../src/renderer/study-assistant.js#L84)

Coordinates <code>current</code>, <code>context</code> inside mountTutor.

**Inputs** No explicit parameters.

**Enclosing function** <code>mountTutor</code>

**Calls** <code>current</code>, <code>context</code>

[See this feature in the running application](../../images/tutor.png)

## Implementation

~~~javascript
(){if(!pane.hidden&&!busy&&route!==current())context();}
~~~
